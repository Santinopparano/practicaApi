fetch('data.json')
    .then(response => response.json())
    .then(tareas => {
        tareas.forEach(tarea => {
            let div = document.createElement('div')
            const h2 = document.createElement('h2')
            h2.textContent = `${tarea.nombre} -- ${tarea.completada}`
            document.body.appendChild(h2);

        });
        

    })
    .catch(error => {
        console.log("hay error papu: ", error)
    });
    