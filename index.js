// Create APIs to add events and retrieve upcoming ones sorted by date. There are only 2 APIs (Post and GET) . GET API can have all possible different combinations of these 3 params - to, from and sort I have given 2 examples below for GET API, but it can have all possible combinations

import express from "express";

const app = express();
app.use(express.json());

const events = [];

app.post("/events", (req, res) => {
    const newEvents = req.body;
    if(!Array.isArray(newEvents)){
        return res.status(400).json({
             message : "Request must be array"
        })
    }
    events.push(...newEvents);
    res.status(201).json({message : "Events added"});
})

app.get("/events", (req, res) => {
    const {from, to, sort = "asc"} = req.query;
    let filteredEvents = [...events];
    if(from){
        filteredEvents = filteredEvents.filter(({date}) => new Date(date) >= new Date(from))
    }
    if(to){
        filteredEvents = filteredEvents.filter(({date}) => new Date(date) <= new Date(to))
    }
    filteredEvents.sort((a,b) => {
        const diff = new Date(a.date) - new Date(b.date);
        return sort === "desc" ? -diff : diff;
    })
    res.status(200).json(filteredEvents);
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`server runing on port ${PORT}`)
})