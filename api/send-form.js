export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    const { text } = req.body

    if (!text) {
        return res.status(400).json({ error: 'Invalid data' })
    }

    try {
        const response = await fetch(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: process.env.CHAT_ID,
                    text
                })
            }
        )
        if (!response.ok) {
            return res.status(502).json({error: "Telegram API Error"})
        }
        res.status(200).json({ success: true })
    } catch {
        res.status(500).json({ error: 'Internal server error' })
    }
}