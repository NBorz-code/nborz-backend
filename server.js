import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
app.use(cors());
app.use(express.json());

// Секретный ключ из настроек Render
const API_KEY = process.env.MAKHKETS_API_KEY;
// Адрес API из твоей документации
const BASE_URL = 'https://fr121.makhkets.ru/panel/api/v1';

app.post('/api/me', async (req, res) => {
    try {
        // Фронтенд будет присылать ID пользователя Telegram
        const userId = req.body.user_id; 
        
        if (!userId) {
            return res.status(400).json({ error: "Не передан user_id" });
        }

        // Стучимся в панель makhkets за данными этого клиента
        const response = await fetch(`${BASE_URL}/customers/${userId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        // Если клиент не найден (новый пользователь)
        if (response.status === 404) {
            return res.json({ 
                status: "not_found", 
                message: "Клиент не найден. Нужно создать." 
            });
        }

        if (!response.ok) {
            throw new Error(`Ошибка API: ${response.status}`);
        }

        const data = await response.json();
        
        // Отдаем данные во фронтенд (адаптируем под то, что ждет наш дизайн)
        res.json({
            status: "success",
            name: data.first_name || "Клиент",
            days_left: data.days_left || 0, 
            expire_date: data.expire_date || "Нет даты",
            sub_url: data.subscription_url || "Нет ключа"
        });

    } catch (error) {
        console.error('Ошибка сервера:', error);
        res.status(500).json({ status: "error", message: "Внутренняя ошибка сервера" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
