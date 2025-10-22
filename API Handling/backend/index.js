import express from 'express'

const app = express();

const port = process.env.PORT || 3000;

app.get('/api/products', (req, res) => {
    const products = [
        {
            id: 1,
            name: "Wireless Headphones",
            price: 2999,
            image: "https://images.unsplash.com/photo-1518444065437-44e3b7a4038a"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 4999,
            image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
        },
        {
            id: 3,
            name: "Gaming Mouse",
            price: 1499,
            image: "https://images.unsplash.com/photo-1616596874395-8c35f3b3de4f"
        },
        {
            id: 4,
            name: "Mechanical Keyboard",
            price: 3599,
            image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68"
        },
        {
            id: 5,
            name: "Bluetooth Speaker",
            price: 2299,
            image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
        },
    ];

    if (req.query.search) {
        const filterproducts = products.filter(products => products.name.includes(req.query.search)) 
        res.send(filterproducts);
        return ;
    }

    setTimeout(() => {
        res.send(products)
    }, 3000);
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})  
