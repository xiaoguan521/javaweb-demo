// 用户管理相关的JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    
    // 为删除按钮添加确认对话框
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!confirm('确定要删除这个用户吗？')) {
                e.preventDefault();
            }
        });
    });
    
    // 表单验证
    const userForm = document.getElementById('userForm');
    if (userForm) {
        userForm.addEventListener('submit', function(e) {
            if (!validateUserForm()) {
                e.preventDefault();
            }
        });
    }
});

// 用户表单验证函数
function validateUserForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    let isValid = true;
    
    // 清除之前的错误样式
    clearErrorStyles();
    
    // 验证姓名
    if (!name || !name.value.trim()) {
        showError(name, '请输入姓名');
        isValid = false;
    }
    
    // 验证邮箱
    if (!email || !email.value.trim()) {
        showError(email, '请输入邮箱地址');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, '请输入有效的邮箱地址');
        isValid = false;
    }
    
    return isValid;
}

// 显示错误信息
function showError(element, message) {
    if (element) {
        element.classList.add('is-invalid');
        
        // 创建或更新错误信息显示
        let errorDiv = element.parentNode.querySelector('.invalid-feedback');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback';
            element.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
    }
}

// 清除错误样式
function clearErrorStyles() {
    const invalidInputs = document.querySelectorAll('.is-invalid');
    invalidInputs.forEach(input => {
        input.classList.remove('is-invalid');
    });
    
    const errorMessages = document.querySelectorAll('.invalid-feedback');
    errorMessages.forEach(msg => {
        msg.remove();
    });
}

// 验证邮箱格式
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 动态加载用户数据（如果需要AJAX功能）
function loadUsers() {
    // 这里可以添加AJAX调用来动态加载用户数据
    console.log('加载用户数据...');
}

// 搜索用户功能
function searchUsers(query) {
    const userRows = document.querySelectorAll('.user-row');
    
    userRows.forEach(row => {
        const userName = row.querySelector('.user-name').textContent.toLowerCase();
        const userEmail = row.querySelector('.user-email').textContent.toLowerCase();
        
        if (userName.includes(query.toLowerCase()) || userEmail.includes(query.toLowerCase())) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}
