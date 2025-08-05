// 示例JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    console.log('页面加载完成');
    
    // 示例功能：为按钮添加点击事件
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('按钮被点击了:', this.textContent);
        });
    });
});

// 示例函数：显示提示信息
function showAlert(message) {
    alert(message);
}

// 示例函数：表单验证
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) {
        console.error('表单未找到:', formId);
        return false;
    }
    
    const inputs = form.querySelectorAll('input[required]');
    for (let input of inputs) {
        if (!input.value.trim()) {
            alert('请填写必需字段: ' + (input.placeholder || input.name));
            input.focus();
            return false;
        }
    }
    return true;
}
