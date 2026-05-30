console.log("JS loaded");

const SUPABASE_URL = "https://pmppznviwbefxuwbunsv.supabase.co";
const SUPABASE_KEY = "sb_publishable_OdQSDoaTh4a4ojUEfOsiVA_tu9Iq8Qz";

// 1. Անունը փոխում ենք supabaseClient-ի
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const form = document.getElementById("rsvpForm");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const guests = document.getElementById("guests").value;

    // 2. Այստեղ նույնպես օգտագործում ենք supabaseClient
    const { error } = await supabaseClient
        .from("guests")
        .insert([
            {
                name: name,
                guests_count: Number(guests)
            }
        ]);

    if (error) {
        console.log(error);
        alert("Սխալ է առաջացել. " + error.message);
    } else {
        alert("Տվյալները պահպանվեցին");
        form.reset();
    }
});