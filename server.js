import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/me', (req, res) => {
    console.log('Получен запрос от Telegram!');
    res.json({
        status: "success",
        name: "Брат",
        days_left: 99,
        expire_date: "01.01.2027",
        sub_url: "https://fr121.makhkets.ru/sub/ТЕСТОВЫЙ_КЛЮЧ"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
