const { createApp } = Vue;

createApp({

    data() {
        return {
            personajes: [],
            categoriaActual: 'Todos',
            busqueda: '',
            personajeSeleccionado: {},
            editandoIndex: null
        }
    },

    computed: {

        personajesFiltrados() {

            let resultado = this.personajes;

            if (this.categoriaActual !== 'Todos') {
                resultado = resultado.filter(p =>
                    p.house === this.categoriaActual
                );
            }

            if (this.busqueda) {
                resultado = resultado.filter(p =>
                    p.name.toLowerCase().includes(this.busqueda.toLowerCase())
                );
            }

            return resultado;
        },

        totalPersonajes() {
            return this.personajes.length;
        },

        totalFiltrados() {
            return this.personajesFiltrados.length;
        },

        porcentaje() {
            if (this.totalPersonajes === 0) return 0;
            return Math.round(
                (this.totalFiltrados / this.totalPersonajes) * 100
            );
        }
    },

    mounted() {

        // Cargar desde localStorage si existe
        if (localStorage.getItem('personajesHP')) {
            this.personajes = JSON.parse(localStorage.getItem('personajesHP'));
        } else {
            fetch("https://hp-api.onrender.com/api/characters")
                .then(res => res.json())
                .then(data => {

                    this.personajes = data.map((p, index) => ({
                        id: index,
                        name: p.name,
                        gender: p.gender || "Desconocido",
                        house: p.house || "Sin casa",
                        actor: p.actor || "Desconocido",
                        patronus: p.patronus || "Desconocido",
                        dateOfBirth: p.dateOfBirth || "Desconocida",
                        ancestry: p.ancestry || "Desconocido",
                        image: p.image && p.image.trim() !== "" ? p.image : null
                    }));

                    this.guardarLocal();
                });
        }
    },

    methods: {

        filtrarPorCategoria(categoria) {
            this.categoriaActual = categoria;
        },

        verDetalle(personaje) {
            this.personajeSeleccionado = personaje;

            const modal = new bootstrap.Modal(
                document.getElementById('detalleModal')
            );
            modal.show();
        },

        eliminarPersonaje(index) {
            if (confirm("¿Deseas eliminar este personaje?")) {
                this.personajes.splice(index, 1);
                this.guardarLocal();
            }
        },

        editarPersonaje(index) {
            let nuevoNombre = prompt("Nuevo nombre:");
            if (nuevoNombre) {
                this.personajes[index].name = nuevoNombre;
                this.guardarLocal();
            }
        },

        guardarLocal() {
            localStorage.setItem(
                'personajesHP',
                JSON.stringify(this.personajes)
            );
        }

    }

}).mount('#app');
