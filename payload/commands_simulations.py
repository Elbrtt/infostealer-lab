import os
import random
import subprocess
from pathlib import Path
from time import sleep

commands = [
    "whoami",
    "pwd",
    "ls -la",
    "echo 'test'",
    "date",
    "hostname",
    "id",
    "env",
    "printenv PATH",
    "cat /etc/os-release",
    "cat /etc/hostname",
    "cat /etc/hosts",
    "cat /etc/passwd",
    "mkdir -p /tmp/test_directory",
    "ls -lah /tmp",
]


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


if __name__ == "__main__":
    shell = detect_shell()
    if shell:
        history_file = Path.home() / f".{shell}_history"
        while True:
            command = random.choice(commands)
            with history_file.open("a") as file:
                file.write(command + "\n")
            sleep(1)
    else:
        print("shell failed to detected")
