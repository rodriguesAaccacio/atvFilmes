import express from "express"
import mysql2 from "mysql2"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())

const sql = mysql2.createPool({
    host: "benserverplex.ddns.net",
    database: "alunos_filmes03TA",
    user: "alunos",
    password: "senhaAlunos"
})

app.get("/todos-filmes", (request, response) => {
    const selectCommand = "SELECT * FROM filmes_AndressaRodriguesRayssaCruz"

    sql.query(selectCommand, (error, data) => {
        if(error){
            console.log(error)
            return
        }

        response.json(data)
    })
})

app.post("/cadastrar-filme", (request, response) => {
    const { titulo, genero, duracao, classificacao } = request.body

    const insertCommand = "INSERT INTO filmes_AndressaRodriguesRayssaCruz (titulo, genero, duracao, classificacao) VALUES (?, ?, ?, ?)"

    sql.query(insertCommand, [titulo, genero, duracao, classificacao], (error) => {
        if(error){
            console.log(error)
            return
        }
       
        response.status(201).json({
            message: "filme cadastrado com sucesso"
        })
    })
})

app.put("/atualizar-filme/:id", (request, response) => {
    const { id } = request.params
    const { titulo, genero, duracao, classificacao } = request.body

    const updateCommand = "UPDATE filmes_AndressaRodriguesRayssaCruz SET titulo = ?, genero = ?, duracao = ?, classificacao = ? WHERE id = ?"
   
    sql.query(updateCommand, [titulo, genero, duracao, classificacao, id], (error) => {
        if (error) {
            console.log(error)
            return
        }

        response.json({
            message: "filme alterado com sucesso"
        })
    })
})

app.delete("/apagar-filme/:id", (request, response) => {
    const { id } = request.params
    const deleteCommand = "DELETE FROM filmes_AndressaRodriguesRayssaCruz WHERE id = ?"
   
    sql.query(deleteCommand, [id], (error) => {
        if (error) {
            console.log(error)
            return
        }
       
        response.json({
            message: "filme apagado com sucesso"
        })
    })
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})
