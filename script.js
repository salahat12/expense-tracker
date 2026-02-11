// ============================================
// EXPENSE TRACKER - TEMPLATE VERSION
// This version uses LOCAL STORAGE
// Your task: Convert this to use the API
// ============================================
let currentPage = 1;
let limit = 10;

let expenseToDelete = null;

// Global Variables
let expenses = [];
let editingExpenseId = null;
let searchQuery = '';

// DOM Elements
const expenseForm = document.getElementById('expense-form');
const expenseName = document.getElementById('expense-name');
const expenseDate = document.getElementById('expense-date');
const expenseAmount = document.getElementById('expense-amount');
const expenseDescription = document.getElementById('expense-description');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');

const searchInput = document.getElementById('search-input');

// ============================================
// INITIALIZATION
// ============================================

fetchExpenses();
setupEventListeners();
// ============================================
// CRUD OPERATIONS (LOCAL STORAGE)
// TODO: Convert these to use API with fetch()

async function fetchExpenses(search = '') {
    document.getElementById('loading').classList.remove('hidden');
    submitBtn.disabled = true;
    try {
        let url = `https://pennypath-server.vercel.app/api/v1/expenses?page=${currentPage}&limit=${limit}`;

        if (search) {
            url += `&search=${encodeURIComponent(search)}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Failed to fetch expenses');
        }

       const result = await response.json();
         expenses = result.data.expenses;

         prevBtn.disabled = result.data.currentPage === 1;
         nextBtn.disabled =
         result.data.currentPage === result.data.totalPages;

       displayExpenses();
       submitBtn.disabled = false;
       document.getElementById('loading').classList.add('hidden');

        } catch (error) {
            document.getElementById('loading').classList.add('hidden');
            submitBtn.disabled = false;
            alert('Error fetching expenses');
            console.error(error);
        }
}

// ============================================

// CREATE - Add new expense
async function createExpense(expenseData) {
    try {
        const response = await fetch(
            'https://pennypath-server.vercel.app/api/v1/expenses',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(expenseData)
            }
        );

        if (!response.ok) {
            throw new Error('Failed to create expense');
        }

        await fetchExpenses();
        showToast('Expense added successfully!', 'success');


    } catch (error) {
        alert('Error creating expense');
        console.error(error);
    }
}
// READ - Get all expenses (with search) - pagination via API


// READ - Get single expense by ID
function getExpenseById(id) {
    return expenses.find(expense => expense.id === id);
}

// UPDATE - Update existing expense
async function updateExpense(id, updatedData) {
    try {
        const response = await fetch(
            `https://pennypath-server.vercel.app/api/v1/expenses/${id}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            }
        );

        if (!response.ok) {
            throw new Error('Failed to update expense');
        }

        await fetchExpenses(); 
    } catch (error) {
        alert('Error updating expense');
        console.error(error);
    }
}
// DELETE - Remove expense
async function deleteExpense(id) {
    try {
        const response = await fetch(
            `https://pennypath-server.vercel.app/api/v1/expenses/${id}`,
            {
                method: 'DELETE'
            }
        );

        if (!response.ok) {
            throw new Error('Failed to delete expense');
        }

        await fetchExpenses();
        showToast('Expense deleted successfully!', 'delete');


    } catch (error) {
        alert('Error deleting expense');
        console.error(error);
    }
}
// ============================================
// UI DISPLAY FUNCTIONS
// ============================================

function displayExpenses() {
    const filteredExpenses = expenses;
    const expensesList = document.getElementById('expenses-list');

    if (filteredExpenses.length === 0) {
        expensesList.innerHTML = `<div class="empty-state"><p>🔍 No matching expenses found</p></div>`;
    } else {
        let expensesHTML = '';

        filteredExpenses.forEach(expense => {
          expensesHTML += `
  <li class="expense-item">
    <div class="expense-info">
      <div class="expense-name">${expense.name}</div>
      <div class="expense-date">${expense.date.split('T')[0]}</div>
      <div class="expense-description">${expense.description || '-'}</div>
    </div>

    <div class="expense-actions">
      <div class="expense-amount">$${expense.amount}</div>

      <div class="action-buttons">
        <button class="btn btn-edit" onclick="editExpense('${expense.id}')">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="btn btn-danger" onclick="handleDelete('${expense.id}')">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  </li>
`;

        });

        expensesList.innerHTML = expensesHTML;
    }
}

// ============================================
// FORM HANDLING
// ============================================

async function handleFormSubmit(event) {
    event.preventDefault();

    const formData = {
        name: expenseName.value.trim(),
        date: expenseDate.value,
        amount: Number(expenseAmount.value),
        description: expenseDescription.value.trim()
    };

    if (editingExpenseId) {
        await updateExpense(editingExpenseId, formData);
        showToast('Expense updated successfully!', 'update');
        editingExpenseId = null;
    } else {
        await createExpense(formData);
    }

    resetForm();
}


function resetForm() {
    expenseForm.reset();
    setDefaultDate();
    editingExpenseId = null;
    submitBtn.textContent = 'Add Expense';
    formTitle.textContent = 'Add New Expense';
    cancelBtn.style.display = 'none';
}

function editExpense(id) {
    const expense = getExpenseById(id);

    if (expense) {
        expenseName.value = expense.name;
        expenseDate.value = expense.date.split('T')[0];
        expenseAmount.value = expense.amount;
        expenseDescription.value = expense.description;

        editingExpenseId = id;
        submitBtn.textContent = 'Update Expense';
        formTitle.textContent = 'Edit Expense';
        cancelBtn.style.display = 'inline-block';

        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// DELETE HANDLING
// ============================================

function handleDelete(id) {
  expenseToDelete = id;
  document.getElementById('delete-modal').classList.remove('hidden');
}


// ============================================
// SEARCH HANDLING
// ============================================

function handleSearch() {
    searchQuery = searchInput.value;
    currentPage = 1;
    fetchExpenses(searchQuery);
}


// ============================================
// EVENT LISTENERS SETUP
// ============================================

function setupEventListeners() {
    expenseForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
    searchInput.addEventListener('input', handleSearch);

    document
      .getElementById('search-btn')
      .addEventListener('click', handleSearch);
}

document.getElementById('confirm-delete').addEventListener('click', async () => {
  await deleteExpense(expenseToDelete);
  document.getElementById('delete-modal').classList.add('hidden');
});

document.getElementById('cancel-delete').addEventListener('click', () => {
  document.getElementById('delete-modal').classList.add('hidden');
});

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        fetchExpenses(searchQuery);
    }
});

nextBtn.addEventListener('click', () => {
    currentPage++;
    fetchExpenses(searchQuery);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================
function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    expenseDate.value = today;
}
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
}

resetForm();
