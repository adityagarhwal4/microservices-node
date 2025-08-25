const express = require('express');
const proxy = require('express-http-proxy');
const jwt = require('jsonwebtoken');

const app = express();

// Authentication middleware
const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        console.log(token);
        jwt.verify(token, 'your-secret-key', (err, user) => {
            if (err) {
                return res.sendStatus(403);
            }
            console.log(user);
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401);
    }
};

app.use('/auth', proxy('http://auth:3003'));
app.use('/products', proxy('http://products:3001'));
app.use('/orders', authenticate, proxy('http://orders:3002')); // Protected route

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API Gateway listening on port ${PORT}`);
});