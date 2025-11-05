$(document).ready(function () {
    // Inicializamos la tabla JTable
    $('#LicenciasTableContainer').jtable({
        title: 'Listado de Licencias',
        actions: {
            listAction: function(postData, jtParams) {
                return $.Deferred(function ($dfd) {
                    $.ajax({
                        url: '/licencias/list', // tu ruta POST en Laravel
                        type: 'POST',
                        dataType: 'json',
                        data: postData,
                        success: function (data) {
                            $dfd.resolve(data); // entregamos los datos a jTable
                        },
                        error: function () {
                            $dfd.reject();
                        }
                    });
                });
            }
        },
        fields: {
            id: { 
                key: true,       
                list: true       
            },
            suboficial: { 
                title: 'Suboficial' 
            },
            tipo: { 
                title: 'Tipo de Licencia' 
            },
            fecha_inicio: { 
                title: 'Fecha Inicio', 
                type: 'date' 
            },
            fecha_fin: { 
                title: 'Fecha Fin', 
                type: 'date' 
            }
        }
    });

    // Cargamos la tabla
    $('#LicenciasTableContainer').jtable('load');
});


