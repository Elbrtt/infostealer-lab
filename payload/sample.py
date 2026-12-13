import requests


def post_data():
    requests.post(
        "http://localhost:8000/",
        json={
            "id": 2,
            "nama": "jane doe",
            "umur": "1m 20s",
            "description": "Windows 11 22H2",
        },
    )


if __name__ == "__main__":
    post_data()
