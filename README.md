# Inmuebles Isal — Coming Soon

Static placeholder page for [Inmuebles Isal](https://inmueblesisal.com) while the full site is in development.

## Local preview

```bash
cd inmuebles-isal
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Deploy to DigitalOcean droplet

1. SSH into the droplet.
2. Install nginx if needed:

```bash
sudo apt update && sudo apt install -y nginx
```

3. Clone this repo on the server:

```bash
sudo mkdir -p /var/www/inmuebles-isal
sudo chown -R $USER:$USER /var/www/inmuebles-isal
git clone <your-github-repo-url> /var/www/inmuebles-isal
```

4. Point nginx at the project root:

```nginx
server {
    listen 80;
    server_name inmueblesisal.com www.inmueblesisal.com;

    root /var/www/inmuebles-isal;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

5. Enable the site and reload nginx:

```bash
sudo ln -s /etc/nginx/sites-available/inmuebles-isal /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

6. Add HTTPS with Certbot when DNS is ready:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d inmueblesisal.com -d www.inmueblesisal.com
```

## Project structure

```
inmuebles-isal/
├── assets/
│   ├── coming-soon-text.svg
│   └── isotipo-isal.svg
├── index.html
├── styles.css
└── README.md
```
