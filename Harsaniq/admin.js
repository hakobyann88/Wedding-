// Գաղտնաբառի ստուգում էջը բացելիս
const password = prompt("Մուտքագրեք ադմինի գաղտնաբառը:");
if (password !== "AnushHarsaniq2026") { // Այստեղ կարող եք փոխել ձեր ուզած գաղտնաբառը
    alert("Սխալ գաղտնաբառ!");
    window.location.href = "index.html"; // Հետ է ուղարկում գլխավոր էջ
}

const SUPABASE_URL = "https://pmppznviwbefxuwbunsv.supabase.co"; 
const SUPABASE_KEY = "sb_publishable_OdQSDoaTh4a4ojUEfOsiVA_tu9Iq8Qz";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function loadGuests() {
    // Բազայից վերցնում ենք բոլոր հյուրերին՝ դասավորված ըստ ժամանակի (նորերը վերևում)
    const { data: guests, error } = await supabaseClient
        .from("guests")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Սխալ տվյալները բեռնելիս:", error);
        return;
    }

    const tableBody = document.getElementById("guestsTableBody");
    let total = 0;

    tableBody.innerHTML = ""; // Մաքրում ենք հին տեքստը

    guests.forEach(guest => {
        total += guest.guests_count; // Գումարում ենք հյուրերի քանակը

        // Սարքում ենք աղյուսակի տողը
        const row = document.createElement("tr");
        
        // Ժամանակը գեղեցիկ սարքելու համար
        const date = new Date(guest.created_at).toLocaleString('hy-AM');

        row.innerHTML = `
            <td><b>${guest.name}</b></td>
            <td>${guest.guests_count}</td>
            <td>${date}</td>
        `;
        tableBody.appendChild(row);
    });

    // Թարմացնում ենք ընդհանուր քանակը էկրանին
    document.getElementById("totalGuests").innerText = total;
}

// Աշխատեցնում ենք ֆունկցիան էջը բացվելիս
loadGuests();