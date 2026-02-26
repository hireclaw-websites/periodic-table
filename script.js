// Complete Periodic Table Data - All 118 Elements
const elements = [
    { number: 1, symbol: "H", name: "Hydrogen", mass: "1.008", type: "nonmetal", col: 1, row: 1 },
    { number: 2, symbol: "He", name: "Helium", mass: "4.003", type: "noble-gas", col: 18, row: 1 },
    { number: 3, symbol: "Li", name: "Lithium", mass: "6.941", type: "alkali-metal", col: 1, row: 2 },
    { number: 4, symbol: "Be", name: "Beryllium", mass: "9.012", type: "alkaline-earth", col: 2, row: 2 },
    { number: 5, symbol: "B", name: "Boron", mass: "10.811", type: "metalloid", col: 13, row: 2 },
    { number: 6, symbol: "C", name: "Carbon", mass: "12.011", type: "nonmetal", col: 14, row: 2 },
    { number: 7, symbol: "N", name: "Nitrogen", mass: "14.007", type: "nonmetal", col: 15, row: 2 },
    { number: 8, symbol: "O", name: "Oxygen", mass: "15.999", type: "nonmetal", col: 16, row: 2 },
    { number: 9, symbol: "F", name: "Fluorine", mass: "18.998", type: "halogen", col: 17, row: 2 },
    { number: 10, symbol: "Ne", name: "Neon", mass: "20.180", type: "noble-gas", col: 18, row: 2 },
    { number: 11, symbol: "Na", name: "Sodium", mass: "22.990", type: "alkali-metal", col: 1, row: 3 },
    { number: 12, symbol: "Mg", name: "Magnesium", mass: "24.305", type: "alkaline-earth", col: 2, row: 3 },
    { number: 13, symbol: "Al", name: "Aluminium", mass: "26.982", type: "post-transition", col: 13, row: 3 },
    { number: 14, symbol: "Si", name: "Silicon", mass: "28.086", type: "metalloid", col: 14, row: 3 },
    { number: 15, symbol: "P", name: "Phosphorus", mass: "30.974", type: "nonmetal", col: 15, row: 3 },
    { number: 16, symbol: "S", name: "Sulfur", mass: "32.065", type: "nonmetal", col: 16, row: 3 },
    { number: 17, symbol: "Cl", name: "Chlorine", mass: "35.453", type: "halogen", col: 17, row: 3 },
    { number: 18, symbol: "Ar", name: "Argon", mass: "39.948", type: "noble-gas", col: 18, row: 3 },
    { number: 19, symbol: "K", name: "Potassium", mass: "39.098", type: "alkali-metal", col: 1, row: 4 },
    { number: 20, symbol: "Ca", name: "Calcium", mass: "40.078", type: "alkaline-earth", col: 2, row: 4 },
    { number: 21, symbol: "Sc", name: "Scandium", mass: "44.956", type: "transition-metal", col: 3, row: 4 },
    { number: 22, symbol: "Ti", name: "Titanium", mass: "47.867", type: "transition-metal", col: 4, row: 4 },
    { number: 23, symbol: "V", name: "Vanadium", mass: "50.942", type: "transition-metal", col: 5, row: 4 },
    { number: 24, symbol: "Cr", name: "Chromium", mass: "51.996", type: "transition-metal", col: 6, row: 4 },
    { number: 25, symbol: "Mn", name: "Manganese", mass: "54.938", type: "transition-metal", col: 7, row: 4 },
    { number: 26, symbol: "Fe", name: "Iron", mass: "55.845", type: "transition-metal", col: 8, row: 4 },
    { number: 27, symbol: "Co", name: "Cobalt", mass: "58.933", type: "transition-metal", col: 9, row: 4 },
    { number: 28, symbol: "Ni", name: "Nickel", mass: "58.693", type: "transition-metal", col: 10, row: 4 },
    { number: 29, symbol: "Cu", name: "Copper", mass: "63.546", type: "transition-metal", col: 11, row: 4 },
    { number: 30, symbol: "Zn", name: "Zinc", mass: "65.380", type: "transition-metal", col: 12, row: 4 },
    { number: 31, symbol: "Ga", name: "Gallium", mass: "69.723", type: "post-transition", col: 13, row: 4 },
    { number: 32, symbol: "Ge", name: "Germanium", mass: "72.640", type: "metalloid", col: 14, row: 4 },
    { number: 33, symbol: "As", name: "Arsenic", mass: "74.922", type: "metalloid", col: 15, row: 4 },
    { number: 34, symbol: "Se", name: "Selenium", mass: "78.960", type: "nonmetal", col: 16, row: 4 },
    { number: 35, symbol: "Br", name: "Bromine", mass: "79.904", type: "halogen", col: 17, row: 4 },
    { number: 36, symbol: "Kr", name: "Krypton", mass: "83.798", type: "noble-gas", col: 18, row: 4 },
    { number: 37, symbol: "Rb", name: "Rubidium", mass: "85.468", type: "alkali-metal", col: 1, row: 5 },
    { number: 38, symbol: "Sr", name: "Strontium", mass: "87.620", type: "alkaline-earth", col: 2, row: 5 },
    { number: 39, symbol: "Y", name: "Yttrium", mass: "88.906", type: "transition-metal", col: 3, row: 5 },
    { number: 40, symbol: "Zr", name: "Zirconium", mass: "91.224", type: "transition-metal", col: 4, row: 5 },
    { number: 41, symbol: "Nb", name: "Niobium", mass: "92.906", type: "transition-metal", col: 5, row: 5 },
    { number: 42, symbol: "Mo", name: "Molybdenum", mass: "95.960", type: "transition-metal", col: 6, row: 5 },
    { number: 43, symbol: "Tc", name: "Technetium", mass: "98.000", type: "transition-metal", col: 7, row: 5 },
    { number: 44, symbol: "Ru", name: "Ruthenium", mass: "101.070", type: "transition-metal", col: 8, row: 5 },
    { number: 45, symbol: "Rh", name: "Rhodium", mass: "102.906", type: "transition-metal", col: 9, row: 5 },
    { number: 46, symbol: "Pd", name: "Palladium", mass: "106.420", type: "transition-metal", col: 10, row: 5 },
    { number: 47, symbol: "Ag", name: "Silver", mass: "107.868", type: "transition-metal", col: 11, row: 5 },
    { number: 48, symbol: "Cd", name: "Cadmium", mass: "112.411", type: "transition-metal", col: 12, row: 5 },
    { number: 49, symbol: "In", name: "Indium", mass: "114.818", type: "post-transition", col: 13, row: 5 },
    { number: 50, symbol: "Sn", name: "Tin", mass: "118.710", type: "post-transition", col: 14, row: 5 },
    { number: 51, symbol: "Sb", name: "Antimony", mass: "121.760", type: "metalloid", col: 15, row: 5 },
    { number: 52, symbol: "Te", name: "Tellurium", mass: "127.600", type: "metalloid", col: 16, row: 5 },
    { number: 53, symbol: "I", name: "Iodine", mass: "126.904", type: "halogen", col: 17, row: 5 },
    { number: 54, symbol: "Xe", name: "Xenon", mass: "131.293", type: "noble-gas", col: 18, row: 5 },
    { number: 55, symbol: "Cs", name: "Cesium", mass: "132.905", type: "alkali-metal", col: 1, row: 6 },
    { number: 56, symbol: "Ba", name: "Barium", mass: "137.327", type: "alkaline-earth", col: 2, row: 6 },
    { number: 57, symbol: "La", name: "Lanthanum", mass: "138.905", type: "lanthanide", col: 3, row: 6 },
    { number: 58, symbol: "Ce", name: "Cerium", mass: "140.116", type: "lanthanide", col: 4, row: 9 },
    { number: 59, symbol: "Pr", name: "Praseodymium", mass: "140.908", type: "lanthanide", col: 5, row: 9 },
    { number: 60, symbol: "Nd", name: "Neodymium", mass: "144.242", type: "lanthanide", col: 6, row: 9 },
    { number: 61, symbol: "Pm", name: "Promethium", mass: "145.000", type: "lanthanide", col: 7, row: 9 },
    { number: 62, symbol: "Sm", name: "Samarium", mass: "150.360", type: "lanthanide", col: 8, row: 9 },
    { number: 63, symbol: "Eu", name: "Europium", mass: "151.964", type: "lanthanide", col: 9, row: 9 },
    { number: 64, symbol: "Gd", name: "Gadolinium", mass: "157.250", type: "lanthanide", col: 10, row: 9 },
    { number: 65, symbol: "Tb", name: "Terbium", mass: "158.925", type: "lanthanide", col: 11, row: 9 },
    { number: 66, symbol: "Dy", name: "Dysprosium", mass: "162.500", type: "lanthanide", col: 12, row: 9 },
    { number: 67, symbol: "Ho", name: "Holmium", mass: "164.930", type: "lanthanide", col: 13, row: 9 },
    { number: 68, symbol: "Er", name: "Erbium", mass: "167.259", type: "lanthanide", col: 14, row: 9 },
    { number: 69, symbol: "Tm", name: "Thulium", mass: "168.934", type: "lanthanide", col: 15, row: 9 },
    { number: 70, symbol: "Yb", name: "Ytterbium", mass: "173.054", type: "lanthanide", col: 16, row: 9 },
    { number: 71, symbol: "Lu", name: "Lutetium", mass: "174.967", type: "lanthanide", col: 17, row: 9 },
    { number: 72, symbol: "Hf", name: "Hafnium", mass: "178.490", type: "transition-metal", col: 4, row: 6 },
    { number: 73, symbol: "Ta", name: "Tantalum", mass: "180.948", type: "transition-metal", col: 5, row: 6 },
    { number: 74, symbol: "W", name: "Tungsten", mass: "183.840", type: "transition-metal", col: 6, row: 6 },
    { number: 75, symbol: "Re", name: "Rhenium", mass: "186.207", type: "transition-metal", col: 7, row: 6 },
    { number: 76, symbol: "Os", name: "Osmium", mass: "190.230", type: "transition-metal", col: 8, row: 6 },
    { number: 77, symbol: "Ir", name: "Iridium", mass: "192.217", type: "transition-metal", col: 9, row: 6 },
    { number: 78, symbol: "Pt", name: "Platinum", mass: "195.084", type: "transition-metal", col: 10, row: 6 },
    { number: 79, symbol: "Au", name: "Gold", mass: "196.967", type: "transition-metal", col: 11, row: 6 },
    { number: 80, symbol: "Hg", name: "Mercury", mass: "200.590", type: "transition-metal", col: 12, row: 6 },
    { number: 81, symbol: "Tl", name: "Thallium", mass: "204.383", type: "post-transition", col: 13, row: 6 },
    { number: 82, symbol: "Pb", name: "Lead", mass: "207.200", type: "post-transition", col: 14, row: 6 },
    { number: 83, symbol: "Bi", name: "Bismuth", mass: "208.980", type: "post-transition", col: 15, row: 6 },
    { number: 84, symbol: "Po", name: "Polonium", mass: "209.000", type: "metalloid", col: 16, row: 6 },
    { number: 85, symbol: "At", name: "Astatine", mass: "210.000", type: "halogen", col: 17, row: 6 },
    { number: 86, symbol: "Rn", name: "Radon", mass: "222.000", type: "noble-gas", col: 18, row: 6 },
    { number: 87, symbol: "Fr", name: "Francium", mass: "223.000", type: "alkali-metal", col: 1, row: 7 },
    { number: 88, symbol: "Ra", name: "Radium", mass: "226.000", type: "alkaline-earth", col: 2, row: 7 },
    { number: 89, symbol: "Ac", name: "Actinium", mass: "227.000", type: "actinide", col: 3, row: 7 },
    { number: 90, symbol: "Th", name: "Thorium", mass: "232.038", type: "actinide", col: 4, row: 10 },
    { number: 91, symbol: "Pa", name: "Protactinium", mass: "231.036", type: "actinide", col: 5, row: 10 },
    { number: 92, symbol: "U", name: "Uranium", mass: "238.029", type: "actinide", col: 6, row: 10 },
    { number: 93, symbol: "Np", name: "Neptunium", mass: "237.000", type: "actinide", col: 7, row: 10 },
    { number: 94, symbol: "Pu", name: "Plutonium", mass: "244.000", type: "actinide", col: 8, row: 10 },
    { number: 95, symbol: "Am", name: "Americium", mass: "243.000", type: "actinide", col: 9, row: 10 },
    { number: 96, symbol: "Cm", name: "Curium", mass: "247.000", type: "actinide", col: 10, row: 10 },
    { number: 97, symbol: "Bk", name: "Berkelium", mass: "247.000", type: "actinide", col: 11, row: 10 },
    { number: 98, symbol: "Cf", name: "Californium", mass: "251.000", type: "actinide", col: 12, row: 10 },
    { number: 99, symbol: "Es", name: "Einsteinium", mass: "252.000", type: "actinide", col: 13, row: 10 },
    { number: 100, symbol: "Fm", name: "Fermium", mass: "257.000", type: "actinide", col: 14, row: 10 },
    { number: 101, symbol: "Md", name: "Mendelevium", mass: "258.000", type: "actinide", col: 15, row: 10 },
    { number: 102, symbol: "No", name: "Nobelium", mass: "259.000", type: "actinide", col: 16, row: 10 },
    { number: 103, symbol: "Lr", name: "Lawrencium", mass: "262.000", type: "actinide", col: 17, row: 10 },
    { number: 104, symbol: "Rf", name: "Rutherfordium", mass: "267.000", type: "transition-metal", col: 4, row: 7 },
    { number: 105, symbol: "Db", name: "Dubnium", mass: "268.000", type: "transition-metal", col: 5, row: 7 },
    { number: 106, symbol: "Sg", name: "Seaborgium", mass: "271.000", type: "transition-metal", col: 6, row: 7 },
    { number: 107, symbol: "Bh", name: "Bohrium", mass: "272.000", type: "transition-metal", col: 7, row: 7 },
    { number: 108, symbol: "Hs", name: "Hassium", mass: "270.000", type: "transition-metal", col: 8, row: 7 },
    { number: 109, symbol: "Mt", name: "Meitnerium", mass: "276.000", type: "transition-metal", col: 9, row: 7 },
    { number: 110, symbol: "Ds", name: "Darmstadtium", mass: "281.000", type: "transition-metal", col: 10, row: 7 },
    { number: 111, symbol: "Rg", name: "Roentgenium", mass: "280.000", type: "transition-metal", col: 11, row: 7 },
    { number: 112, symbol: "Cn", name: "Copernicium", mass: "285.000", type: "transition-metal", col: 12, row: 7 },
    { number: 113, symbol: "Nh", name: "Nihonium", mass: "284.000", type: "post-transition", col: 13, row: 7 },
    { number: 114, symbol: "Fl", name: "Flerovium", mass: "289.000", type: "post-transition", col: 14, row: 7 },
    { number: 115, symbol: "Mc", name: "Moscovium", mass: "288.000", type: "post-transition", col: 15, row: 7 },
    { number: 116, symbol: "Lv", name: "Livermorium", mass: "293.000", type: "post-transition", col: 16, row: 7 },
    { number: 117, symbol: "Ts", name: "Tennessine", mass: "294.000", type: "halogen", col: 17, row: 7 },
    { number: 118, symbol: "Og", name: "Oganesson", mass: "294.000", type: "noble-gas", col: 18, row: 7 }
];

const typeLabels = {
    "alkali-metal": "Alkali Metal",
    "alkaline-earth": "Alkaline Earth Metal",
    "transition-metal": "Transition Metal",
    "post-transition": "Post-Transition Metal",
    "metalloid": "Metalloid",
    "nonmetal": "Nonmetal",
    "halogen": "Halogen",
    "noble-gas": "Noble Gas",
    "lanthanide": "Lanthanide",
    "actinide": "Actinide"
};

function initPeriodicTable() {
    const table = document.getElementById('periodicTable');
    
    // Create 10 rows x 18 columns grid
    for (let row = 1; row <= 10; row++) {
        for (let col = 1; col <= 18; col++) {
            const element = elements.find(e => e.row === row && e.col === col);
            
            if (element) {
                const elDiv = createElementDiv(element);
                table.appendChild(elDiv);
            } else {
                const emptyDiv = document.createElement('div');
                table.appendChild(emptyDiv);
            }
        }
    }
}

function createElementDiv(element) {
    const div = document.createElement('div');
    div.className = `element ${element.type}`;
    div.dataset.number = element.number;
    div.dataset.name = element.name.toLowerCase();
    div.dataset.symbol = element.symbol.toLowerCase();
    div.dataset.type = element.type;
    
    div.innerHTML = `
        <span class="element-number">${element.number}</span>
        <span class="element-symbol">${element.symbol}</span>
        <span class="element-name">${element.name}</span>
        <span class="element-mass">${element.mass}</span>
    `;
    
    div.addEventListener('click', () => showElementDetails(element));
    
    return div;
}

function showElementDetails(element) {
    const modal = document.getElementById('elementModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-element">
            <div class="modal-symbol ${element.type}">${element.symbol}</div>
            <div class="modal-name">${element.name}</div>
            <div class="modal-details">
                <div class="detail-item">
                    <div class="detail-label">Atomic Number</div>
                    <div class="detail-value">${element.number}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Atomic Mass</div>
                    <div class="detail-value">${element.mass} u</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Category</div>
                    <div class="detail-value">${typeLabels[element.type]}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Symbol</div>
                    <div class="detail-value">${element.symbol}</div>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const elements = document.querySelectorAll('.element');
        
        elements.forEach(el => {
            const name = el.dataset.name;
            const symbol = el.dataset.symbol;
            const number = el.dataset.number;
            
            if (name.includes(query) || symbol.includes(query) || number.includes(query)) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });
    });
}

function setupFilter() {
    const filterSelect = document.getElementById('filterSelect');
    
    filterSelect.addEventListener('change', (e) => {
        const filter = e.target.value;
        const elements = document.querySelectorAll('.element');
        
        elements.forEach(el => {
            if (filter === 'all' || el.dataset.type === filter) {
                el.classList.remove('dimmed');
                el.style.opacity = '1';
            } else {
                el.classList.add('dimmed');
                el.style.opacity = '0.2';
            }
        });
    });
}

function setupModal() {
    const modal = document.getElementById('elementModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initPeriodicTable();
    setupSearch();
    setupFilter();
    setupModal();
});
