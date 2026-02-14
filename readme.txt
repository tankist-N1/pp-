status docker
sudo systemctl start docker
sudo docker build -t people-api .
sudo docker run -p 8000:8000 people-api