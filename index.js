const express = require('express');

const app = express()

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML with Visuals</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background-color: #f4f4f4;
            color: #333;
        }
        h1 {
            text-align: center;
            color: #2c3e50;
        }
        .image-container {
            text-align: center;
            margin: 20px 0;
        }
        img {
            max-width: 300px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
        .chart-container {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            max-width: 500px;
            margin: auto;
        }
        svg {
            width: 100%;
            height: 200px;
        }
        .bar {
            fill: steelblue;
            transition: fill 0.2s ease;
        }
        .bar:hover {
            fill: orange;
        }
        .label {
            font-size: 12px;
            fill: #333;
        }
    </style>
</head>
<body>

    <h1>Sample HTML Page with Visuals</h1>

    <!-- Image Section -->
    <div class="image-container">
        <img src="https://via.placeholder.com/300x200.png?text=Sample+Image" alt="Sample Visual">
    </div>

    <!-- SVG Bar Chart -->
    <div class="chart-container">
        <h2 style="text-align:center;">Simple Bar Chart</h2>
        <svg viewBox="0 0 350 200">
            <!-- Bars -->
            <rect class="bar" x="50" y="50" width="40" height="100"></rect>
            <rect class="bar" x="120" y="30" width="40" height="120"></rect>
            <rect class="bar" x="190" y="80" width="40" height="70"></rect>
            <rect class="bar" x="260" y="20" width="40" height="130"></rect>

            <!-- Labels -->
            <text class="label" x="65" y="170" text-anchor="middle">A</text>
            <text class="label" x="140" y="170" text-anchor="middle">B</text>
            <text class="label" x="210" y="170" text-anchor="middle">C</text>
            <text class="label" x="280" y="170" text-anchor="middle">D</text>
        </svg>
    </div>

</body>
</html>
`)
})

app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000')
})
via.placeholder.com