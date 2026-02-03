document.addEventListener('DOMContentLoaded', () => {
    const allStudents = [];
    const form = document.getElementById('evaluationForm');
    const resetBtn = document.getElementById('resetBtn');
    const resultSection = document.getElementById('resultSection');
    const resultPlaceholder = document.getElementById('resultPlaceholder');
    const errorMsg = document.getElementById('errorMsg');
    const saveResultBtn = document.getElementById('saveResultBtn');


    const displayStudentName = document.getElementById('displayStudentName');
    const displayTotal = document.getElementById('displayTotal');
    const displayAverage = document.getElementById('displayAverage');
    const displayPercentage = document.getElementById('displayPercentage');
    const displayGrade = document.getElementById('displayGrade');
    const displayStatus = document.getElementById('displayStatus');
    const gradeContainer = document.getElementById('gradeContainer');
    const performanceMessage = document.getElementById('performanceMessage');

    let currentResult = null;

    resetBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to reset the form? This will clear all entered data.")) {
            form.reset();
            resultSection.classList.add('hidden');
            resultPlaceholder.classList.remove('hidden');
            errorMsg.classList.add('hidden');
            currentResult = null;

            const successMsg = document.createElement('div');
            successMsg.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce';
            successMsg.textContent = 'Form Cleared Successfully';
            document.body.appendChild(successMsg);

            setTimeout(() => {
                successMsg.remove();
            }, 3000);
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        errorMsg.classList.add('hidden');
        errorMsg.textContent = '';

    
        const name = document.getElementById('studentName').value.trim();

        const subjects = {
            'JavaScript': Number(document.getElementById('jsMark').value),
            'English': Number(document.getElementById('engMark').value),
            'Networking': Number(document.getElementById('netMark').value),
            'Math': Number(document.getElementById('mathMark').value),
            'Hardware': Number(document.getElementById('hwMark').value),
            'Somali': Number(document.getElementById('somMark').value)
        };

        // 3. Validation
        if (!name) { showError("Student name is required."); return; }

        for (const [sub, mark] of Object.entries(subjects)) {
            if (mark < 0 || mark > 100 || isNaN(mark)) {
                showError(`${sub} mark must be between 0 and 100.`);
                return;
            }
        }

        
        const inputs = document.querySelectorAll('.subject-input');
        for (let input of inputs) {
            if (input.value.trim() === '') {
                showError("All subject fields must be filled.");
                return;
            }
        }

    
        const values = Object.values(subjects);
        const total = values.reduce((acc, curr) => acc + curr, 0);
        const average = total / 6;
        const percentage = (total / 600) * 100;

        
        let grade = '';
        if (average >= 80) grade = 'A';
        else if (average >= 70) grade = 'B';
        else if (average >= 60) grade = 'C';
        else if (average >= 50) grade = 'D';
        else grade = 'Fail';

        const status = grade === 'Fail' ? 'FAIL' : 'PASS';

        let message = '';
        if (grade === 'A') message = "Outstanding performance! Keep it up.";
        else if (grade === 'B') message = "Good performance, but there is room for improvement.";
        else if (grade === 'C' || grade === 'D') message = "Fair result. More effort is needed.";
        else message = "Result below pass level. Academic improvement required.";

    
        currentResult = {
            name,
            subjects,
            total,
            average,
            percentage,
            grade,
            status,
            message
        };

        updateResultUI(currentResult);
    });

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.classList.remove('hidden');
    }

    function updateResultUI(result) {
        resultPlaceholder.classList.add('hidden');
        resultSection.classList.remove('hidden');

        displayStudentName.textContent = result.name;
        displayTotal.textContent = `${result.total}/600`;
        displayAverage.textContent = `${result.average.toFixed(1)}`;
        displayPercentage.textContent = `${result.percentage.toFixed(1)}%`;
        displayGrade.textContent = result.grade;
        displayStatus.textContent = result.status;
        performanceMessage.textContent = result.message;

    
        gradeContainer.className = 'flex items-center justify-center p-4 rounded-xl border-2 transition duration-500';
        displayStatus.className = 'inline-block px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider ml-2';

        if (result.status === 'FAIL') {
            gradeContainer.classList.add('bg-red-50', 'border-red-200', 'text-red-700');
            displayGrade.className = 'block text-5xl font-extrabold mb-1 text-red-600';
            displayStatus.classList.add('bg-red-100', 'text-red-800');
            performanceMessage.className = 'text-sm font-semibold text-red-800 italic';
            performanceMessage.parentElement.className = 'text-center p-3 bg-red-50 rounded-lg border border-red-100';
        } else {
            gradeContainer.classList.add('bg-green-50', 'border-green-200', 'text-green-700');
            displayGrade.className = 'block text-5xl font-extrabold mb-1 text-green-600';
            displayStatus.classList.add('bg-green-100', 'text-green-800');
            performanceMessage.className = 'text-sm font-semibold text-green-800 italic';
            performanceMessage.parentElement.className = 'text-center p-3 bg-green-50 rounded-lg border border-green-100';
        }

        
        if (window.innerWidth < 1024) {
            resultSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    saveResultBtn.addEventListener('click', () => {
        if (!currentResult) return;

        allStudents.push(currentResult);
        renderStudentTable();
        updateGlobalStats();

    
        alert("Student result saved to list successfully!");
    
    });

    function renderStudentTable() {
        const tbody = document.getElementById('studentTableBody');
        tbody.innerHTML = '';

        if (allStudents.length === 0) {
            tbody.innerHTML = `
                <tr id="emptyRow">
                    <td colspan="12" class="px-6 py-8 text-center text-gray-400 italic">
                        No student records yet. Evaluate a student and save result to see them here.
                    </td>
                </tr>`;
            return;
        }

        allStudents.forEach(student => {
            const tr = document.createElement('tr');
            const statusColor = student.status === 'PASS' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50';

            tr.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${student.name}</td>
                <td class="px-3 py-4 text-center text-sm text-gray-500">${student.subjects['JavaScript']}</td>
                <td class="px-3 py-4 text-center text-sm text-gray-500">${student.subjects['English']}</td>
                <td class="px-3 py-4 text-center text-sm text-gray-500">${student.subjects['Networking']}</td>
                <td class="px-3 py-4 text-center text-sm text-gray-500">${student.subjects['Math']}</td>
                <td class="px-3 py-4 text-center text-sm text-gray-500">${student.subjects['Hardware']}</td>
                <td class="px-3 py-4 text-center text-sm text-gray-500">${student.subjects['Somali']}</td>
                <td class="px-4 py-4 text-center text-sm font-bold text-gray-700">${student.total}</td>
                <td class="px-4 py-4 text-center text-sm font-bold text-gray-700">${student.average.toFixed(1)}</td>
                <td class="px-4 py-4 text-center text-sm font-bold text-gray-700">${student.percentage.toFixed(1)}%</td>
                <td class="px-4 py-4 text-center text-sm font-bold text-gray-900">${student.grade}</td>
                <td class="px-4 py-4 text-center text-sm font-bold">
                    <span class="px-2 py-1 rounded-full text-xs ${statusColor}">${student.status}</span>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    function updateGlobalStats() {
        if (allStudents.length === 0) return;

        const totals = allStudents.map(s => s.total);
        const maxTotal = Math.max(...totals);
        const minTotal = Math.min(...totals);

        const highestStudent = allStudents.find(s => s.total === maxTotal);
        const lowestStudent = allStudents.find(s => s.total === minTotal);

        if (highestStudent) {
            document.getElementById('globalHigh').textContent = `${highestStudent.name} (${highestStudent.percentage.toFixed(1)}%)`;
        }
        if (lowestStudent) {
            document.getElementById('globalLow').textContent = `${lowestStudent.name} (${lowestStudent.percentage.toFixed(1)}%)`;
        }
    }

});
