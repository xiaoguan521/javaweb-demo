<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <base href="${pageContext.request.contextPath}/">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Spring MVC Demo - 首页</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
            <a class="navbar-brand" href=".">Spring MVC Demo</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link active" href=".">首页</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="about">关于</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="users">用户管理</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="contact">联系我们</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <div class="container mt-5">
        <div class="row">
            <div class="col-md-12">
                <div class="jumbotron bg-light p-5 rounded">
                    <h1 class="display-4">${message}</h1>
                    <p class="lead">这是一个基于Spring MVC + JSP的Java Web演示项目。</p>
                    <hr class="my-4">
                    <p>当前时间: <strong>${currentTime}</strong></p>
                    <a class="btn btn-primary btn-lg" href="users" role="button">用户管理</a>
                    <a class="btn btn-secondary btn-lg" href="about" role="button">了解更多</a>
                </div>
            </div>
        </div>

        <div class="row mt-4">
            <div class="col-md-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">Spring MVC</h5>
                        <p class="card-text">使用Spring MVC框架构建Web应用程序。</p>
                        <a href="about" class="btn btn-outline-primary">了解更多</a>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">用户管理</h5>
                        <p class="card-text">简单的用户信息管理功能演示。</p>
                        <a href="users" class="btn btn-outline-primary">查看用户</a>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">联系我们</h5>
                        <p class="card-text">通过表单提交功能联系我们。</p>
                        <a href="contact" class="btn btn-outline-primary">联系我们</a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
    <!-- 引入自定义JavaScript文件 -->
    <script src="static/js/app.js"></script>
</body>
</html>
