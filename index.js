console.log("iniciando programa")
const url_api = "https://fakestoreapi.com"
const argumentos = process.argv.slice(2)

const argumentos_validos = ["GET", "POST", "DELETE"]
console.log("argumentos: ", argumentos)

async function main(argumentos) {
    if (!argumentos_validos.includes(argumentos[0])) {
        console.log("Método no válido. Use: GET, POST, o DELETE")
        return
    }

    switch (argumentos[0]) {
        case "GET":
            if (argumentos[1] === "products" && argumentos.length === 2) {
                try {
                    const response = await fetch(`${url_api}/products`, {
                        method: "GET",
                    })
                    if (response.status !== 200) {
                        throw new Error(`Error en la solicitud: ${response.status}`)
                    }
                    const data = await response.json()
                    data.forEach((element) => {
                        console.log(element)
                    })
                    console.log(data)
                } catch (error) {
                    console.error("Error al obtener los productos:", error)
                }
            } else if (
                argumentos[1] &&
                argumentos[1].includes("/") &&
                argumentos[1].includes("products")
            ) {
                const id_base = argumentos[1].split("/")
                try {
                    const id = parseInt(id_base[1], 10)
                    const response = await fetch(`${url_api}/products/${id}`, {
                        method: "GET",
                    })
                    if (response.status !== 200) {
                        throw new Error(`Error en la solicitud: ${response.status}`)
                    }
                    const data = await response.json()
                    console.log(data)
                } catch (error) {
                    console.error("Error al obtener el producto:", error)
                }
            } else {
                console.log("Argumentos insuficientes para GET. Use: GET products o GET /products/<id>")
            }
            break

        case "POST":
            if (argumentos.length === 4) {
                const [, nombre, precio, categoria] = argumentos
                try {
                    const response = await fetch(`${url_api}/products`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            nombre,
                            precio: parseFloat(precio),
                            categoria,
                        }),
                    })
                    if (response.status !== 201) {
                        throw new Error(`Error en la solicitud: ${response.status}`)
                    }
                    const data = await response.json()
                    console.log(data)
                } catch (error) {
                    console.error("Error al crear el producto:", error)
                }
            } else {
                console.log("Argumentos insuficientes para POST. Use: POST <nombre> <precio> <categoria>")
            }
            break

        case "DELETE":
            if (
                argumentos[1] &&
                argumentos[1].includes("/") &&
                argumentos[1].includes("products")
            ) {
                const id_base = argumentos[1].split("/")
                try {
                    const id = parseInt(id_base[1], 10)
                    const response = await fetch(`${url_api}/products/${id}`, {
                        method: "DELETE",
                    })
                    if (!response.ok) {
                        throw new Error(`Error en la solicitud: ${response.status}`)
                        break;
                    }
                    const data = await response.json()
                    console.log(data)
                    break
                } catch (error) {
                    console.error("Error al eliminar el producto:", error)
                }
                
            } else {
                console.log("Argumentos insuficientes para DELETE. Use: DELETE /products/<id>")
            }
            break

        default:
            console.log("Método no válido. Use: GET, POST, o DELETE")
    }
}

main(argumentos)
