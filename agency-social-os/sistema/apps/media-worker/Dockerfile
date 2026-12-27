FROM ubuntu:24.04
RUN apt-get update && apt-get install -y --no-install-recommends python3-pip ffmpeg fonts-dejavu-core && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY requirements*.txt ./
RUN pip install --break-system-packages --no-cache-dir -r requirements.txt -r requirements-subtitulos.txt
COPY *.py ./
RUN useradd -m app && mkdir -p /home/app/.cache && chown -R app /home/app
USER app
CMD ["uvicorn", "servicio:app", "--host", "0.0.0.0", "--port", "8000"]
