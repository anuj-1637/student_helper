        document.addEventListener('DOMContentLoaded', function() {
            const now = new Date();
            document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });

            const tabButtons = document.querySelectorAll('.tab-btn');
            tabButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const tabId = button.getAttribute('data-tab');
                    tabButtons.forEach(btn => btn.classList.remove('border-blue-600', 'text-blue-600'));
                    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
                    
                    button.classList.add('border-blue-600', 'text-blue-600');
                    document.getElementById(tabId).classList.add('active');
                });
            });

            tabButtons[0].classList.add('border-blue-600', 'text-blue-600');

            initializeSampleData();
            renderTimetable();
            renderAssignments();
            renderSubjects();
            renderNotes();
        });

        function showAddClassModal() {
            document.getElementById('addClassModal').classList.remove('hidden');
        }

        function showAddAssignmentModal() {
            document.getElementById('addAssignmentModal').classList.remove('hidden');
        }

        function showAddSubjectModal() {
            document.getElementById('addSubjectModal').classList.remove('hidden');
        }

        function showAddNoteModal() {
            document.getElementById('addNoteModal').classList.remove('hidden');
        }

        function hideModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
        }
        function initializeSampleData() {
            if (!localStorage.getItem('timetable')) {
                const sampleTimetable = [
                    { subject: 'Mathematics', teacher: 'Dr. Sharma', time: '09:00', day: 'Monday', room: 'Room 101' },
                    { subject: 'Physics', teacher: 'Prof. Gupta', time: '11:00', day: 'Monday', room: 'Lab 201' }
                ];
                localStorage.setItem('timetable', JSON.stringify(sampleTimetable));
            }

            if (!localStorage.getItem('assignments')) {
                const sampleAssignments = [
                    { title: 'Math Project', subject: 'Mathematics', description: 'Complete chapter 5 exercises', dueDate: '2024-01-15', dueTime: '23:59', completed: false },
                    { title: 'Physics Lab Report', subject: 'Physics', description: 'Experiment 3 analysis', dueDate: '2024-01-12', dueTime: '17:00', completed: true }
                ];
                localStorage.setItem('assignments', JSON.stringify(sampleAssignments));
            }

            if (!localStorage.getItem('subjects')) {
                const sampleSubjects = [
                    { name: 'Mathematics', total: 30, attended: 25 },
                    { name: 'Physics', total: 25, attended: 20 }
                ];
                localStorage.setItem('subjects', JSON.stringify(sampleSubjects));
            }

            if (!localStorage.getItem('notes')) {
                const sampleNotes = [
                    { title: 'Calculus Formulas', subject: 'Mathematics', content: 'Important formulas for integration and differentiation...', date: new Date().toISOString() },
                    { title: 'Quantum Physics', subject: 'Physics', content: 'Notes on quantum mechanics principles...', date: new Date().toISOString() }
                ];
                localStorage.setItem('notes', JSON.stringify(sampleNotes));
            }
        }

        function renderTimetable() {
            const timetable = JSON.parse(localStorage.getItem('timetable') || '[]');
            const timetableGrid = document.getElementById('timetable-grid');
            const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            
            timetableGrid.innerHTML = '';
            
            days.forEach(day => {
                const dayClasses = timetable.filter(cls => cls.day === day);
                const dayColumn = document.createElement('div');
                dayColumn.className = 'day-column bg-gray-50 p-4 rounded-lg';
                dayColumn.innerHTML = `
                    <h3 class="font-semibold text-gray-800 mb-4 text-center">${day}</h3>
                    <div class="space-y-3">
                        ${dayClasses.length ? dayClasses.map(cls => `
                            <div class="bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-500">
                                <div class="font-medium text-gray-800">${cls.subject}</div>
                                <div class="text-sm text-gray-600">${cls.time}</div>
                                <div class="text-xs text-gray-500">${cls.teacher} • ${cls.room}</div>
                            </div>
                        `).join('') : `
                            <div class="text-center text-gray-400 py-8">
                                <i class="fas fa-calendar-times text-2xl mb-2"></i>
                                <div>No classes</div>
                            </div>
                        `}
                    </div>
                `;
                timetableGrid.appendChild(dayColumn);
            });
        }

        function addClass(event) {
            event.preventDefault();
            const form = event.target;
            const formData = new FormData(form);
            
            const newClass = {
                subject: formData.get('subject'),
                teacher: formData.get('teacher'),
                time: formData.get('time'),
                day: formData.get('day'),
                room: formData.get('room')
            };

            const timetable = JSON.parse(localStorage.getItem('timetable') || '[]');
            timetable.push(newClass);
            localStorage.setItem('timetable', JSON.stringify(timetable));
            
            hideModal('addClassModal');
            form.reset();
            renderTimetable();
        }

        function renderAssignments() {
            const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
            const assignmentsList = document.getElementById('assignments-list');
            
            assignmentsList.innerHTML = assignments.map(assignment => `
                <div class="bg-white p-4 rounded-lg shadow-md border-l-4 ${assignment.completed ? 'border-green-500' : 'border-red-500'}">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-semibold text-gray-800">${assignment.title}</h3>
                        <span class="text-xs px-2 py-1 rounded-full ${assignment.completed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                            ${assignment.completed ? 'Completed' : 'Pending'}
                        </span>
                    </div>
                    <div class="text-sm text-gray-600 mb-2">Subject: ${assignment.subject}</div>
                    <div class="text-sm text-gray-700 mb-3">${assignment.description}</div>
                    <div class="text-xs text-gray-500">
                        Due: ${new Date(assignment.dueDate).toLocaleDateString()} at ${assignment.dueTime}
                    </div>
                    <div class="flex justify-end space-x-2 mt-4">
                        <button onclick="toggleAssignmentCompletion(${assignments.indexOf(assignment)})" class="text-sm px-3 py-1 rounded ${assignment.completed ? 'bg-gray-200 text-gray-700' : 'bg-green-500 text-white'}">
                            ${assignment.completed ? 'Mark Pending' : 'Mark Done'}
                        </button>
                        <button onclick="deleteAssignment(${assignments.indexOf(assignment)})" class="text-sm px-3 py-1 bg-red-500 text-white rounded">
                            Delete
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function addAssignment(event) {
            event.preventDefault();
            const form = event.target;
            const formData = new FormData(form);
            
            const newAssignment = {
                title: formData.get('title'),
                subject: formData.get('subject'),
                description: formData.get('description'),
                dueDate: formData.get('dueDate'),
                dueTime: formData.get('dueTime'),
                completed: false
            };

            const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
            assignments.push(newAssignment);
            localStorage.setItem('assignments', JSON.stringify(assignments));
            
            hideModal('addAssignmentModal');
            form.reset();
            renderAssignments();
        }

        function toggleAssignmentCompletion(index) {
            const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
            assignments[index].completed = !assignments[index].completed;
            localStorage.setItem('assignments', JSON.stringify(assignments));
            renderAssignments();
        }

        function deleteAssignment(index) {
            const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
            assignments.splice(index, 1);
            localStorage.setItem('assignments', JSON.stringify(assignments));
            renderAssignments();
        }

        function renderSubjects() {
            const subjects = JSON.parse(localStorage.getItem('subjects') || '[]');
            const subjectsList = document.getElementById('subjects-list');
            const statsContainer = document.getElementById('attendance-stats');
            
            subjectsList.innerHTML = subjects.map(subject => {
                const percentage = ((subject.attended / subject.total) * 100).toFixed(1);
                return `
                    <div class="bg-white p-4 rounded-lg shadow-md">
                        <h3 class="font-semibold text-gray-800 mb-3">${subject.name}</h3>
                        <div class="text-sm text-gray-600 mb-2">
                            Attended: ${subject.attended} / ${subject.total} classes
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div class="h-2 rounded-full ${percentage >= 75 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}" 
                                 style="width: ${percentage}%"></div>
                        </div>
                        <div class="text-xs text-gray-500 mb-3">${percentage}% attendance</div>
                        <div class="flex justify-between">
                            <button onclick="markAttendance(${subjects.indexOf(subject)}, true)" class="text-sm px-3 py-1 bg-green-500 text-white rounded">
                                Present
                            </button>
                            <button onclick="markAttendance(${subjects.indexOf(subject)}, false)" class="text-sm px-3 py-1 bg-red-500 text-white rounded">
                                Absent
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            const totalClasses = subjects.reduce((sum, subj) => sum + subj.total, 0);
            const attendedClasses = subjects.reduce((sum, subj) => sum + subj.attended, 0);
            const overallPercentage = totalClasses > 0 ? ((attendedClasses / totalClasses) * 100).toFixed(1) : 0;

            statsContainer.innerHTML = `
                <div class="bg-blue-50 p-4 rounded-lg text-center">
                    <div class="text-3xl font-bold text-blue-600 mb-2">${totalClasses}</div>
                    <div class="text-sm text-blue-800">Total Classes</div>
                </div>
                <div class="bg-green-50 p-4 rounded-lg text-center">
                    <div class="text-3xl font-bold text-green-600 mb-2">${attendedClasses}</div>
                    <div class="text-sm text-green-800">Classes Attended</div>
                </div>
                <div class="bg-purple-50 p-4 rounded-lg text-center">
                    <div class="text-3xl font-bold text-purple-600 mb-2">${overallPercentage}%</div>
                    <div class="text-sm text-purple-800">Overall Attendance</div>
                </div>
            `;
        }

        function addSubject(event) {
            event.preventDefault();
            const form = event.target;
            const formData = new FormData(form);
            
            const newSubject = {
                name: formData.get('name'),
                total: parseInt(formData.get('total')),
                attended: parseInt(formData.get('attended'))
            };

            const subjects = JSON.parse(localStorage.getItem('subjects') || '[]');
            subjects.push(newSubject);
            localStorage.setItem('subjects', JSON.stringify(subjects));
            
            hideModal('addSubjectModal');
            form.reset();
            renderSubjects();
        }

        function markAttendance(index, present) {
            const subjects = JSON.parse(localStorage.getItem('subjects') || '[]');
            subjects[index].total++;
            if (present) {
                subjects[index].attended++;
            }
            localStorage.setItem('subjects', JSON.stringify(subjects));
            renderSubjects();
        }

        function renderNotes() {
            const notes = JSON.parse(localStorage.getItem('notes') || '[]');
            const notesList = document.getElementById('notes-list');
            
            notesList.innerHTML = notes.map(note => `
                <div class="bg-white p-4 rounded-lg shadow-md">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-semibold text-gray-800">${note.title}</h3>
                        ${note.subject ? `<span class="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">${note.subject}</span>` : ''}
                    </div>
                    <div class="text-sm text-gray-600 mb-3 truncate">${note.content}</div>
                    <div class="text-xs text-gray-400">
                        ${new Date(note.date).toLocaleDateString()}
                    </div>
                    <div class="flex justify-end space-x-2 mt-4">
                        <button onclick="viewNote(${notes.indexOf(note)})" class="text-sm px-3 py-1 bg-blue-500 text-white rounded">
                            View
                        </button>
                        <button onclick="deleteNote(${notes.indexOf(note)})" class="text-sm px-3 py-1 bg-red-500 text-white rounded">
                            Delete
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function addNote(event) {
            event.preventDefault();
            const form = event.target;
            const formData = new FormData(form);
            
            const newNote = {
                title: formData.get('title'),
                subject: formData.get('subject'),
                content: formData.get('content'),
                date: new Date().toISOString()
            };

            const notes = JSON.parse(localStorage.getItem('notes') || '[]');
            notes.push(newNote);
            localStorage.setItem('notes', JSON.stringify(notes));
            
            hideModal('addNoteModal');
            form.reset();
            renderNotes();
        }

        function viewNote(index) {
            const notes = JSON.parse(localStorage.getItem('notes') || '[]');
            const note = notes[index];
            alert(`Note: ${note.title}\n\n${note.content}`);
        }

        function deleteNote(index) {
            const notes = JSON.parse(localStorage.getItem('notes') || '[]');
            notes.splice(index, 1);
            localStorage.setItem('notes', JSON.stringify(notes));
            renderNotes();
        }

        document.addEventListener('click', function(event) {
            const modals = document.querySelectorAll('[id$="Modal"]');
            modals.forEach(modal => {
                if (event.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        });