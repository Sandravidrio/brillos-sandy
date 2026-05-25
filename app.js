const supabaseUrl =  "https://ktanilaxxmyaprocfuhd.supabase.co";

const supabaseKey = "sb_publishable_Q3SExdmCwuhqmoO7zCkLlg_5uf_5INx";

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

const form = document.getElementById("formPedido");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const producto = document.getElementById("producto").value;
  const telefono = document.getElementById("telefono").value;
  const mensaje = document.getElementById("mensaje").value;

  const { error } = await supabase
    .from("pedidos")
    .insert([
      {
        nombre: nombre,
        producto: producto,
        telefono: telefono,
        mensaje: mensaje
      }
    ]);

  if (error) {
    respuesta.textContent = "Ocurrió un error al enviar el pedido.";
    respuesta.style.color = "red";
    console.log(error);
  } else {
    respuesta.textContent = "Pedido enviado correctamente.";
    respuesta.style.color = "green";
    form.reset();
  }
});