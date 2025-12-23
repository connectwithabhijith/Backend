require('dotenv').config()
const express = require("express");
const app =  express()

const githubData = {
  "login": "connectwithabhijith",
  "id": 239016855,
  "node_id": "U_kgDODj8blw",
  "avatar_url": "https://avatars.githubusercontent.com/u/239016855?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/connectwithabhijith",
  "html_url": "https://github.com/connectwithabhijith",
  "followers_url": "https://api.github.com/users/connectwithabhijith/followers",
  "following_url": "https://api.github.com/users/connectwithabhijith/following{/other_user}",
  "gists_url": "https://api.github.com/users/connectwithabhijith/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/connectwithabhijith/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/connectwithabhijith/subscriptions",
  "organizations_url": "https://api.github.com/users/connectwithabhijith/orgs",
  "repos_url": "https://api.github.com/users/connectwithabhijith/repos",
  "events_url": "https://api.github.com/users/connectwithabhijith/events{/privacy}",
  "received_events_url": "https://api.github.com/users/connectwithabhijith/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 2,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-10-19T16:02:13Z",
  "updated_at": "2025-10-19T16:02:13Z"
}

app.get('/',(req,res)=> {
    res.send("Hello World");
})

app.get('/twitter',(req,res)=> {
    res.send("twitter page");
})

app.get('/github',(req,res)=>{
    res.json(githubData);
})

app.listen(process.env.PORT,()=>{
    console.log("server running");
})