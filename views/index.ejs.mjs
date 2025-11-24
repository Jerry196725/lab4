<!DOCTYPE html>
<html>
<%- include('partials/head.ejs') %>
<style>
    body {
        background-image: url("solar-system.jpg");
        background-size: cover;
        background-attachment: fixed;
        background-position: center;
    }
</style>
<body>
    <h1>The Solar System</h1>
    <%- include('partials/nav.ejs') %>
    <div class="content">
        <img src="/img/solar-system.jpg" alt="Solar System">
        <p>Explore our magnificent solar system! Click on any planet above to learn more.</p>
    </div>
    <%- include('partials/footer.ejs') %>
</body>
</html>