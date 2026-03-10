const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let items = ['Apple', 'Banana', 'Orange'];
app.get('/items', (req, res) => {
    res.json(items);
});

app.post('/items', (req, res) => {
    const newItem = req.body.item;
    if (!newItem) {
        return res.status(400).json({ error: 'Item is required' });
    }
    items.push(newItem);
    res.json(items);
});


app.use(express.static('public'));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});