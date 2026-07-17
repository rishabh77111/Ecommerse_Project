import express from 'express';
const app=express();

//! health routes

app.get("/", (req, res) => {
    console.log("health route");
    res.status(200).json({
        message: "server is healthy",
        success: true,
    });
});
export default app;