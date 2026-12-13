from time import sleep

import requests

# ip address
# cat /etc/os-release
# latest-connect
# latest command


def post_data():
    requests.post(
        "http://localhost:8000/",
        json={
            "id": 4,
            "nama": "june doe",
            "umur": "3m 23s",
            "description": "Windows 11 22H2",
        },
    )


if __name__ == "__main__":
    try:
        while True:
            post_data()
            sleep(10)
    except KeyboardInterrupt:
        print("Keyboard Interrupt")
