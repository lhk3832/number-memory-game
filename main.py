"""숫자 메모리 게임 - 터미널 버전
48장 카드, 1~24 숫자 짝 맞추기.
조작: 방향키로 이동, Enter/Space 로 카드 뒤집기, Q 로 나가기.
브라우저 버전: python main.py web
"""
import json
import os
import random
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
SAVE = os.path.join(HERE, "memory48.json")
COLS, ROWS = 8, 6

DIFF = {"easy": ("쉬움", 0.30), "normal": ("보통", 0.65), "hard": ("어려움", 0.95)}
DEFAULT = {"diff": "normal", "delay": 1.0, "names": ["", ""], "best": None}

# ---------------------------------------------------------------- 입력
try:
    import msvcrt

    def getkey():
        ch = msvcrt.getwch()
        if ch in ("\x00", "\xe0"):
            return {"H": "up", "P": "down", "K": "left", "M": "right"}.get(msvcrt.getwch(), "")
        if ch in ("\r", "\n", " "):
            return "enter"
        if ch == "\x03":
            raise KeyboardInterrupt
        return ch.lower()

    def flush():
        while msvcrt.kbhit():
            msvcrt.getwch()

except ImportError:  # macOS / Linux
    import select
    import termios
    import tty

    def getkey():
        fd = sys.stdin.fileno()
        old = termios.tcgetattr(fd)
        try:
            tty.setraw(fd)
            ch = sys.stdin.read(1)
            if ch == "\x1b":
                if select.select([sys.stdin], [], [], 0.05)[0]:
                    sys.stdin.read(1)
                    return {"A": "up", "B": "down", "D": "left", "C": "right"}.get(sys.stdin.read(1), "")
                return "q"
            if ch in ("\r", "\n", " "):
                return "enter"
            if ch == "\x03":
                raise KeyboardInterrupt
            return ch.lower()
        finally:
            termios.tcsetattr(fd, termios.TCSADRAIN, old)

    def flush():
        termios.tcflush(sys.stdin.fileno(), termios.TCIFLUSH)


# ---------------------------------------------------------------- 화면
RESET = "\x1b[0m"
PALETTE = [196, 202, 208, 214, 220, 190, 154, 118, 82, 46, 48, 50,
           51, 45, 39, 33, 27, 63, 99, 135, 171, 207, 201, 197]
OWNER_BG = {0: 24, 1: 125, "solo": 22}  # P1 파랑, P2 빨강, 혼자 초록


def clear():
    sys.stdout.write("\x1b[H\x1b[2J")


def out(s=""):
    sys.stdout.write(s + "\n")


def load():
    cfg = json.loads(json.dumps(DEFAULT))
    try:
        with open(SAVE, encoding="utf-8") as f:
            cfg.update(json.load(f))
    except (OSError, ValueError):
        pass
    return cfg


def save(cfg):
    try:
        with open(SAVE, "w", encoding="utf-8") as f:
            json.dump(cfg, f, ensure_ascii=False)
    except OSError:
        pass


def fmt(sec):
    return f"{int(sec) // 60}:{int(sec) % 60:02d}"


def menu(title, options, sub=""):
    i = 0
    while True:
        clear()
        out(f"\x1b[1;33m  ▣ {title}{RESET}")
        if sub:
            out(f"  \x1b[90m{sub}{RESET}")
        out()
        for k, o in enumerate(options):
            out(("  \x1b[1;36m▶ " if k == i else "    ") + o + RESET)
        out("\n  \x1b[90m↑↓ 이동 · Enter 선택 · Q 뒤로{}".format(RESET))
        sys.stdout.flush()
        k = getkey()
        if k == "up":
            i = (i - 1) % len(options)
        elif k == "down":
            i = (i + 1) % len(options)
        elif k == "enter":
            return i
        elif k == "q":
            return -1


# ---------------------------------------------------------------- 게임
def play(mode, cfg):
    def names():
        n1 = cfg["names"][0].strip() or ("나" if mode == "ai" else "플레이어 1")
        n2 = "AI" if mode == "ai" else (cfg["names"][1].strip() or "플레이어 2")
        return [n1, n2]

    nm = names()
    nums = [i // 2 + 1 for i in range(48)]
    random.shuffle(nums)
    cards = [{"n": n, "up": False, "done": False, "own": None} for n in nums]
    mem = {}
    p = DIFF[cfg["diff"]][1]
    st = {"turn": 0, "moves": 0, "start": None, "status": "카드를 고르세요", "cur": 0}
    score = [0, 0]

    def cell(i):
        c = cards[i]
        if c["done"]:
            txt = f"\x1b[48;5;{OWNER_BG[c['own']]}m\x1b[97m {c['n']:>2} {RESET}"
        elif c["up"]:
            txt = f"\x1b[48;5;{PALETTE[(c['n'] * 7) % 24]}m\x1b[30;1m {c['n']:>2} {RESET}"
        else:
            txt = "\x1b[90m ▒▒ " + RESET
        return txt

    def draw():
        clear()
        out("\x1b[1;33m  ▣ 숫자 메모리 게임\x1b[0m")
        if mode == "solo":
            el = time.time() - st["start"] if st["start"] else 0
            out(f"  시도 {st['moves']}회   맞춘 짝 {score[0]}/24   시간 {fmt(el)}"
                f"   최소기록 {cfg['best']['moves'] if cfg['best'] else '-'}")
        else:
            a = "\x1b[1;34m" if st["turn"] == 0 else "\x1b[34m"
            b = "\x1b[1;31m" if st["turn"] == 1 else "\x1b[31m"
            out(f"  {a}{'▶' if st['turn'] == 0 else ' '} {nm[0]} {score[0]}{RESET}   "
                f"남은 짝 {24 - sum(score)}   {b}{'▶' if st['turn'] == 1 else ' '} {nm[1]} {score[1]}{RESET}")
        out()
        for r in range(ROWS):
            line = "  "
            for c in range(COLS):
                i = r * COLS + c
                is_cur = i == st["cur"] and not (mode == "ai" and st["turn"] == 1)
                body = cell(i)
                line += ("\x1b[1;97m[" + RESET + body + "\x1b[1;97m]" + RESET) if is_cur else (" " + body + " ")
            out(line)
            out()
        out("  \x1b[93m" + st["status"] + RESET)
        out("  \x1b[90m방향키 이동 · Enter/Space 뒤집기 · Q 나가기" + RESET)
        sys.stdout.flush()

    def remember(i):
        if i not in mem and random.random() < p:
            mem[i] = cards[i]["n"]

    def flip(i):
        if st["start"] is None:
            st["start"] = time.time()
        cards[i]["up"] = True
        remember(i)
        draw()

    def resolve(a, b):
        """두 장이 뒤집힌 뒤 판정. 짝이면 True."""
        st["moves"] += 1
        draw()
        time.sleep(0.5)
        t = st["turn"] if mode != "solo" else "solo"
        if cards[a]["n"] == cards[b]["n"]:
            for k in (a, b):
                cards[k]["done"] = True
                cards[k]["own"] = t
                mem.pop(k, None)
            score[st["turn"]] += 1
            st["status"] = "짝 성공!" + ("" if mode == "solo" else f" {nm[st['turn']]} · 한 번 더!")
            draw()
            return True
        st["status"] = "틀렸어요"
        draw()
        time.sleep(cfg["delay"])
        for k in (a, b):
            cards[k]["up"] = False
        if mode != "solo":
            st["turn"] ^= 1
            st["status"] = f"{nm[st['turn']]}의 차례"
        else:
            st["status"] = "다시 도전!"
        flush()
        return False

    def free(unknown_only=False):
        return [i for i, c in enumerate(cards)
                if not c["done"] and not c["up"] and not (unknown_only and i in mem)]

    def ai_turn():
        time.sleep(0.7)
        byn = {}
        for i, n in mem.items():
            if not cards[i]["done"]:
                byn.setdefault(n, []).append(i)
        pair = next((v for v in byn.values() if len(v) >= 2), None)
        if pair:
            first = pair[0]
        else:
            pool = free(True) or free()
            first = random.choice(pool)
        flip(first)
        time.sleep(0.8)
        n = cards[first]["n"]
        second = next((i for i, m in mem.items()
                       if i != first and m == n and not cards[i]["done"] and not cards[i]["up"]), None)
        if second is None:
            pool = free(True) or free()
            second = random.choice(pool)
        flip(second)
        resolve(first, second)

    st["status"] = "카드를 고르세요" if mode == "solo" else f"{nm[0]}의 차례"
    first = None
    while sum(score) < 24:
        if mode == "ai" and st["turn"] == 1:
            draw()
            ai_turn()
            continue
        draw()
        k = getkey()
        cur = st["cur"]
        if k == "left":
            st["cur"] = cur - 1 if cur % COLS else cur + COLS - 1
        elif k == "right":
            st["cur"] = cur + 1 if (cur + 1) % COLS else cur - COLS + 1
        elif k == "up":
            st["cur"] = (cur - COLS) % 48
        elif k == "down":
            st["cur"] = (cur + COLS) % 48
        elif k == "q":
            return
        elif k == "enter":
            c = cards[cur]
            if c["up"] or c["done"]:
                continue
            flip(cur)
            if first is None:
                first = cur
            else:
                resolve(first, cur)
                first = None

    # ---- 종료
    elapsed = time.time() - st["start"] if st["start"] else 0
    draw()
    out()
    if mode == "solo":
        rec = (not cfg["best"] or st["moves"] < cfg["best"]["moves"]
               or (st["moves"] == cfg["best"]["moves"] and elapsed < cfg["best"]["time"]))
        out(f"  \x1b[1;32m클리어! 시도 {st['moves']}회 · {fmt(elapsed)} (이론상 최소 24회){RESET}")
        if rec:
            out("  \x1b[1;33m★ 신기록! ★" + RESET)
            cfg["best"] = {"moves": st["moves"], "time": int(elapsed)}
            save(cfg)
    else:
        a, b = score
        out("  \x1b[1;33m" + ("무승부!" if a == b else f"🏆 {nm[0] if a > b else nm[1]} 승리!") + f"  ({a} : {b}){RESET}")
    out("\n  아무 키나 누르면 돌아갑니다.")
    sys.stdout.flush()
    flush()
    getkey()


# ---------------------------------------------------------------- 설정
def ask_name(cfg, k):
    clear()
    sys.stdout.write("\x1b[?25h")
    try:
        v = input(f"  플레이어 {k + 1} 이름 (최대 8자, 비우면 기본값): ").strip()[:8]
    except EOFError:
        v = ""
    sys.stdout.write("\x1b[?25l")
    cfg["names"][k] = v
    save(cfg)


def settings(cfg):
    while True:
        best = f"{cfg['best']['moves']}회 ({fmt(cfg['best']['time'])})" if cfg["best"] else "없음"
        i = menu("설정", [
            f"AI 난이도: {DIFF[cfg['diff']][0]}",
            f"틀렸을 때 보여주는 시간: {cfg['delay']}초",
            f"플레이어 1 이름: {cfg['names'][0] or '(기본)'}",
            f"플레이어 2 이름: {cfg['names'][1] or '(기본)'}",
            f"혼자서 최소기록: {best}  (Enter 로 초기화)",
            "뒤로",
        ])
        if i in (-1, 5):
            return
        if i == 0:
            keys = list(DIFF)
            cfg["diff"] = keys[(keys.index(cfg["diff"]) + 1) % 3]
        elif i == 1:
            opts = [1.5, 1.0, 0.6]
            cfg["delay"] = opts[(opts.index(cfg["delay"]) + 1) % 3] if cfg["delay"] in opts else 1.0
        elif i in (2, 3):
            ask_name(cfg, i - 2)
        elif i == 4:
            cfg["best"] = None
        save(cfg)


def duo(cfg):
    while True:
        i = menu("둘이서 플레이", [f"AI와 대결 (난이도: {DIFF[cfg['diff']][0]})", "둘이서 번갈아 (한 기기)", "뒤로"])
        if i in (-1, 2):
            return
        play("ai" if i == 0 else "local", cfg)


def main():
    if len(sys.argv) > 1 and sys.argv[1] == "web":
        import webbrowser
        from pathlib import Path
        webbrowser.open(Path(HERE, "index.html").as_uri())
        return
    os.system("")  # Windows 에서 ANSI 색상 활성화
    cfg = load()
    sys.stdout.write("\x1b[?25l")
    try:
        while True:
            i = menu("숫자 메모리 게임", ["혼자서 플레이", "둘이서 플레이", "설정", "종료"],
                     "48장의 카드, 1~24 짝을 찾아라")
            if i in (-1, 3):
                break
            if i == 0:
                play("solo", cfg)
            elif i == 1:
                duo(cfg)
            else:
                settings(cfg)
    except KeyboardInterrupt:
        pass
    finally:
        sys.stdout.write("\x1b[?25h" + RESET + "\n")


if __name__ == "__main__":
    main()
