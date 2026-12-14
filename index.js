const express = require('express')
const exphbs = require('express-handlebars')
const mysql = require('mysql2')
const port = 3000

const app = express()

app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars')
app.use(express.static('public'))
app.use(express.urlencoded({
    extended: true
}))
app.use(express.json())


app.get('/', (req,res)=>{
    res.render('home')
})

app.post('/books/insertbook', (req,res)=>{
    const title = req.body.title
    const pageqty = req.body.pageqty

   const sql =  `INSERT INTO Books(title, pageqty) VALUES ('${title}', '${pageqty}')`
    conn.query(sql, (err)=>{
        console.log(err)
    })
    res.redirect('/books')
})

app.get('/books', (req,res)=>{
    const sql = `SELECT * FROM Books`
    
    conn.query(sql, (err, data)=>{
        if(err){
            console.log(err)}
        const books = data
        res.render('books', {books})
    })

})

app.get('/books/:id', (req,res)=>{
    const id = req.params.id
    const sql = `SELECT * FROM books WHERE id = ${id}`

    conn.query(sql, (err, data)=>{
        if(err){
            console.log(err)
        }
        const book = data[0]

        res.render('book', {book})
    })

})

app.get('/books/edit/:id', (req,res)=>{
    const id = req.params.id
    const sql = `SELECT * FROM Books WHERE id=${id}`

    conn.query(sql, (err,data)=>{
        const book = data[0]
        res.render('editbook', book)
    })
})

app.post('/books/updatebook', (req,res)=>{
    const id = req.body.id
    const title = req.body.title
    const pageqty = req.body.pageqty

    const sql = `UPDATE Books SET title = '${title}', pageqty = '${pageqty}' WHERE id = '${id}'`

    conn.query(sql, (err)=>{
        if(err){
            console.log(err)
        }
        res.redirect('/books')
    })
})

app.post('/books/remove/:id', (req,res)=>{
    const id = req.params.id
    const sql = `DELETE FROM BOOKS Where id=${id}`

    conn.query(sql, (err)=>{
        if(err){
            console.log(err)
        }
        res.redirect('/books')
    })
})


const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'mysql',
    database: 'bd_livros_4M'
})

conn.connect((err)=>{
    if(err){
        console.log(err)
    }
    app.listen(port, ()=>{
        console.log(`O servidor está rodando na porta ${port}`)
    })
})