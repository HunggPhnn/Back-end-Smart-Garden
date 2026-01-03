Cách chạy server:

1. mở terminal từ thư mục sau clone
2. docker-compose -f docker/docker-compose.yml up -d
3. npm install
4. cấu hình .env:
   DATABASE_URL="postgresql://postgres:postgres@localhost:5433/smart_garden?schema=public"

# ==========================================

# MQTT BROKER - Mosquitto

# ==========================================

MQTT_BROKER_URL="mqtt://localhost:1883"
MQTT_USERNAME=""
MQTT_PASSWORD=""

# ==========================================

# SERVER

# ==========================================

PORT=3000
NODE_ENV=development

5. npx prisma migrate dev --name init
6. npx prisma generate
7. npm run start:dev

tiêu chảy vl
