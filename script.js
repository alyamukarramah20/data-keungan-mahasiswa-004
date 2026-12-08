
const form = document.getElementById("financeForm");
const typeInput = document.getElementById("type");
const dateInput = document.getElementById("date");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const plannedInput = document.getElementById("planned");
const amountInput = document.getElementById("amount");
const noteInput = document.getElementById("note");
const editId = document.getElementById("editId");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const initialInput = document.getElementById("initialBalance");

let transactions = JSON.parse(
    localStorage.getItem("blueFinanceData") || "[]"
);

const monthNames = [
    "Januari", "Februari", "Maret", "April",
    "Mei", "Juni", "Juli", "Agustus",
    "September", "Oktober", "November", "Desember"
];

const pieColors = [
    "#76a5dc", "#dc91ad", "#9985c9",
    "#65ae91", "#efbd79", "#829ec0",
    "#c6a3d9", "#89c4db"
];

function money(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
}

function getToday() {
    const d = new Date();

    return d.getFullYear() + "-" +
        String(d.getMonth() + 1).padStart(2, "0") + "-" +
        String(d.getDate()).padStart(2, "0");
}

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString(
        "id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}

document.getElementById("today").textContent =
    new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

dateInput.value = getToday();

function saveData() {
    localStorage.setItem(
        "blueFinanceData",
        JSON.stringify(transactions)
    );
}

function getInitialKey() {
    return "blueInitial-" + yearInput.value + "-" + monthInput.value;
}

function getInitialBalance() {
    return Number(localStorage.getItem(getInitialKey()) || 0);
}

function saveInitialBalance() {
    const value = Number(initialInput.value);

    if (value < 0 || !Number.isFinite(value)) {
        alert("Masukkan saldo awal dengan benar.");
        return;
    }

    localStorage.setItem(getInitialKey(), value);

    render();

    alert("Saldo awal bulan berhasil disimpan 💙");
}

document.getElementById("saveInitialBtn").onclick =
    saveInitialBalance;

function loadInitialBalance() {
    initialInput.value = getInitialBalance();
}

function setupYears() {
    const currentYear = new Date().getFullYear();

    const years = [...new Set([
        currentYear,
        ...transactions.map(t => Number(t.date.slice(0, 4)))
    ])].sort((a, b) => b - a);

    const previous = yearInput.value;

    yearInput.innerHTML = "";

    years.forEach(year => {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        yearInput.appendChild(option);
    });

    yearInput.value = years.includes(Number(previous))
        ? previous
        : String(currentYear);
}

function getFiltered() {
    return transactions.filter(t =>
        t.date.slice(5, 7) === monthInput.value &&
        t.date.slice(0, 4) === yearInput.value
    ).sort((a, b) => a.date.localeCompare(b.date));
}

function createCell(row, value, className = "") {
    const td = document.createElement("td");
    td.textContent = value;
    td.className = className;
    row.appendChild(td);
    return td;
}

function createActions(row, t) {
    const td = document.createElement("td");

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.className = "edit-btn";
    edit.onclick = () => editTransaction(t.id);

    const del = document.createElement("button");
    del.textContent = "Hapus";
    del.className = "delete-btn";
    del.onclick = () => deleteTransaction(t.id);

    td.append(edit, del);
    row.appendChild(td);
}

function renderTransactionTable(type, bodyId, footerId) {
    const list = getFiltered().filter(t => t.type === type);

    const body = document.getElementById(bodyId);
    const footer = document.getElementById(footerId);

    body.innerHTML = "";
    footer.innerHTML = "";

    let totalPlanned = 0;
    let totalActual = 0;

    list.forEach((t, index) => {
        totalPlanned += t.planned;
        totalActual += t.amount;

        const row = document.createElement("tr");

        createCell(row, index + 1);
        createCell(row, formatDate(t.date));
        createCell(row, t.name);
        createCell(row, t.category);
        createCell(row, money(t.planned));
        createCell(row, money(t.amount),
            type === "income" ? "money-in" : "money-out");

        createCell(row, money(t.planned - t.amount), "difference");

        createActions(row, t);

        body.appendChild(row);
    });

    const row = document.createElement("tr");

    createCell(row, "");
    createCell(row, "");
    createCell(row, "TOTAL");
    createCell(row, "");
    createCell(row, money(totalPlanned));
    createCell(row, money(totalActual));
    createCell(row, money(totalPlanned - totalActual));
    createCell(row, "");

    footer.appendChild(row);

    return totalActual;
}

function renderSimpleTable(type, bodyId, footerId) {
    const list = getFiltered().filter(t => t.type === type);

    const body = document.getElementById(bodyId);
    const footer = document.getElementById(footerId);

    body.innerHTML = "";
    footer.innerHTML = "";

    let total = 0;

    list.forEach(t => {
        total += t.amount;

        const row = document.createElement("tr");

        createCell(row, formatDate(t.date));
        createCell(row, t.name);
        createCell(row, money(t.amount));

        createActions(row, t);

        body.appendChild(row);
    });

    const row = document.createElement("tr");

    createCell(row, "");
    createCell(row, "TOTAL");
    createCell(row, money(total));
    createCell(row, "");

    footer.appendChild(row);

    return total;
}

function renderBarChart(income, expense, saving) {
    const chart = document.getElementById("barChart");

    chart.innerHTML = "";

    const max = Math.max(income, expense, saving, 1);

    const items = [
        ["Pendapatan", income, "income-color"],
        ["Pengeluaran", expense, "expense-color"],
        ["Simpanan", saving, "saving-color"]
    ];

    items.forEach(item => {
        const group = document.createElement("div");
        group.className = "bar-group";

        const bar = document.createElement("div");
        bar.className = "bar " + item[2];
        bar.style.height = Math.max(item[1] / max * 100, 1) + "%";

        const value = document.createElement("span");
        value.className = "bar-value";
        value.textContent = money(item[1]);

        const label = document.createElement("span");
        label.className = "bar-label";
        label.textContent = item[0];

        bar.appendChild(value);
        group.append(bar, label);
        chart.appendChild(group);
    });
}

function renderPieChart(expenses) {
    const chart = document.getElementById("pieChart");
    const legend = document.getElementById("pieLegend");

    legend.innerHTML = "";

    const categories = {};

    expenses.forEach(t => {
        categories[t.category] =
            (categories[t.category] || 0) + t.amount;
    });

    const items = Object.entries(categories);
    const total = items.reduce((sum, item) => sum + item[1], 0);

    if (total === 0) {
        chart.style.background = "#eaf3ff";
        return;
    }

    let current = 0;

    const gradients = items.map((item, index) => {
        const end = current + item[1] / total * 100;

        const gradient =
            pieColors[index % pieColors.length] +
            " " + current + "% " + end + "%";

        current = end;

        const row = document.createElement("div");
        row.className = "pie-item";

        const dot = document.createElement("span");
        dot.className = "pie-dot";
        dot.style.background = pieColors[index % pieColors.length];

        const label = document.createElement("span");
        label.textContent = item[0] + " " +
            Math.round(item[1] / total * 100) + "%";

        row.append(dot, label);
        legend.appendChild(row);

        return gradient;
    });

    chart.style.background =
        "conic-gradient(" + gradients.join(",") + ")";
}

function renderSummary(income, expense, saving, debt, initial) {
    const balance = initial + income - expense - saving;

    document.getElementById("totalIncome").textContent = money(income);
    document.getElementById("totalExpense").textContent = money(expense);
    document.getElementById("totalSaving").textContent = money(saving);
    document.getElementById("totalBalance").textContent = money(balance);

    const summary = document.getElementById("summaryTable");

    summary.innerHTML = "";

    const rows = [
        ["Uang Masuk Awal Bulan", initial],
        ["Total Pendapatan", income],
        ["Total Pengeluaran", expense],
        ["Total Simpanan", saving],
        ["Total Hutang", debt],
        ["Saldo Akhir", balance]
    ];

    rows.forEach(item => {
        const row = document.createElement("tr");

        createCell(row, item[0]);
        createCell(row, money(item[1]));

        summary.appendChild(row);
    });
}

function render() {
    const initial = getInitialBalance();

    const income = renderTransactionTable(
        "income", "incomeTable", "incomeFooter"
    );

    const expense = renderTransactionTable(
        "expense", "expenseTable", "expenseFooter"
    );

    const saving = renderSimpleTable(
        "saving", "savingTable", "savingFooter"
    );

    const debt = renderSimpleTable(
        "debt", "debtTable", "debtFooter"
    );

    renderSummary(income, expense, saving, debt, initial);

    renderBarChart(income, expense, saving);

    renderPieChart(
        getFiltered().filter(t => t.type === "expense")
    );
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const amount = Number(amountInput.value);
    const planned = Number(plannedInput.value);
    const name = nameInput.value.trim();

    if (!name || amount < 0 || planned < 0 ||
        !Number.isFinite(amount) || !Number.isFinite(planned)) {
        alert("Periksa kembali nama dan jumlah transaksi.");
        return;
    }

    const id = editId.value ? Number(editId.value) : Date.now();

    const transaction = {
        id,
        type: typeInput.value,
        date: dateInput.value,
        name,
        category: categoryInput.value,
        planned,
        amount,
        note: noteInput.value.trim()
    };

    if (editId.value) {
        transactions = transactions.map(t =>
            t.id === id ? transaction : t
        );
    } else {
        transactions.push(transaction);
    }

    saveData();

    setupYears();

    monthInput.value = transaction.date.slice(5, 7);
    yearInput.value = transaction.date.slice(0, 4);

    loadInitialBalance();

    resetForm();
    render();

    alert("Data keuangan berhasil disimpan 💙");
});

function editTransaction(id) {
    const t = transactions.find(item => item.id === id);

    if (!t) return;

    editId.value = t.id;
    typeInput.value = t.type;
    dateInput.value = t.date;
    nameInput.value = t.name;
    categoryInput.value = t.category;
    plannedInput.value = t.planned;
    amountInput.value = t.amount;
    noteInput.value = t.note;

    saveBtn.textContent = "Simpan Perubahan";
    cancelBtn.hidden = false;

    form.scrollIntoView({ behavior: "smooth" });
}

function deleteTransaction(id) {
    if (!confirm("Apakah kamu yakin ingin menghapus transaksi ini?")) {
        return;
    }

    transactions = transactions.filter(t => t.id !== id);

    saveData();
    setupYears();
    render();
}

function resetForm() {
    form.reset();

    editId.value = "";
    dateInput.value = getToday();

    saveBtn.textContent = "+ Tambah Data";
    cancelBtn.hidden = true;
}

cancelBtn.onclick = resetForm;

monthInput.onchange = function() {
    loadInitialBalance();
    render();
};

yearInput.onchange = function() {
    loadInitialBalance();
    render();
};

document.getElementById("exportBtn").onclick = function() {
    const list = getFiltered();
    const rows = [
        ["Hari dan Tanggal", "Jenis", "Nama", "Kategori",
         "Perkiraan", "Sebenarnya", "Selisih", "Catatan"]
    ];

    list.forEach(t => {
        rows.push([
            formatDate(t.date),
            t.type,
            t.name,
            t.category,
            t.planned,
            t.amount,
            t.planned - t.amount,
            t.note
        ]);
    });

    const csv = rows.map(row =>
        row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(";")
    ).join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Laporan_Keuangan_Mahasiswa.csv";
    link.click();

    URL.revokeObjectURL(url);
};

document.getElementById("printBtn").onclick = function() {
    window.print();
};

setupYears();
loadInitialBalance();
render();
