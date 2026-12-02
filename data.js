const namaSaya = "candya";
let usia = 16;

const biodata = document.getElementById('biodata');
console.log(biodata)

function generatedBiodata() {
    let generasi;

    if (usia >= 15 && usia <20) {
        generasi = 'generasi remaja';
    } else {
        // INI KONDISI JIKA GA KEPENUHIN
        console.log('anda siapa')
    }

    return biodata.innerHTML = generasi;
};

generatedBiodata();

