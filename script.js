
class GraphicsPipelineDemo {
    constructor() {
        // Get canvas and context
        this.canvas = document.getElementById('mainCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Define objects in scene
        this.objects = {
            triangle: {
                type: 'triangle',
                vertices: [
                    { x: 0, y: -40 },  // top vertex
                    { x: -35, y: 30 }, // bottom left
                    { x: 35, y: 30 }   // bottom right
                ],
                position: { x: 250, y: 250 },  // world position
                rotation: 0,
                scale: 1,
                color: '#FF6B6B',
                velocity: { x: 2, y: 1.5 }
            },
            square: {
                type: 'square',
                // GEOMETRY STAGE: Square vertices (centered at origin)
                vertices: [
                    { x: -30, y: -30 },
                    { x: 30, y: -30 },
                    { x: 30, y: 30 },
                    { x: -30, y: 30 }
                ],
                position: { x: 550, y: 250 },
                rotation: 0,
                scale: 1,
                color: '#4ECDC4',
                velocity: { x: -1.5, y: 2 }
            }
        };
        
        this.animationId = null;
        this.isAnimating = true;
        
        // Setup event listeners (Application Stage)
        this.setupEventListeners();
        
        // Start animation
        this.animate();
    }
    
    setupEventListeners() {
        // Button controls
        document.getElementById('animateBtn').addEventListener('click', () => {
            this.isAnimating = !this.isAnimating;
            if (this.isAnimating) this.animate();
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetPositions();
        });
        
        document.getElementById('colorBtn').addEventListener('click', () => {
            this.randomizeColors();
        });
        
        // Click interaction
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            this.handleClick(mouseX, mouseY);
        });
    }
    
    resetPositions() {
        // APPLICATION STAGE: Scene management
        this.objects.triangle.position = { x: 250, y: 250 };
        this.objects.square.position = { x: 550, y: 250 };
        this.objects.triangle.rotation = 0;
        this.objects.square.rotation = 0;
    }
    
    randomizeColors() {
        // APPLICATION STAGE: User interaction
        this.objects.triangle.color = this.getRandomColor();
        this.objects.square.color = this.getRandomColor();
    }
    
    getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    
    handleClick(mouseX, mouseY) {
        // Simple hit detection (Application Stage)
        console.log(`Clicked at (${mouseX}, ${mouseY})`);
        
        // Flash effect on click
        this.ctx.save();
        this.ctx.globalAlpha = 0.3;
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.restore();
    }
    
    updatePositions() {
        // APPLICATION STAGE: Game logic and animation
        if (!this.isAnimating) return;
        
        // Update triangle position with boundary checking
        this.objects.triangle.position.x += this.objects.triangle.velocity.x;
        this.objects.triangle.position.y += this.objects.triangle.velocity.y;
        
        // Bounce off walls
        if (this.objects.triangle.position.x < 50 || this.objects.triangle.position.x > 750) {
            this.objects.triangle.velocity.x *= -1;
        }
        if (this.objects.triangle.position.y < 50 || this.objects.triangle.position.y > 450) {
            this.objects.triangle.velocity.y *= -1;
        }
        
        // Update square position
        this.objects.square.position.x += this.objects.square.velocity.x;
        this.objects.square.position.y += this.objects.square.velocity.y;
        
        if (this.objects.square.position.x < 50 || this.objects.square.position.x > 750) {
            this.objects.square.velocity.x *= -1;
        }
        if (this.objects.square.position.y < 50 || this.objects.square.position.y > 450) {
            this.objects.square.velocity.y *= -1;
        }
        
        // Add some rotation for visual interest
        this.objects.triangle.rotation += 0.02;
        this.objects.square.rotation += 0.015;
    }
    
    transformVertex(vertex, position, rotation, scale) {
        // Step 1: Scale
        let x = vertex.x * scale;
        let y = vertex.y * scale;
        
        // Step 2: Rotate
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);
        const rotatedX = x * cos - y * sin;
        const rotatedY = x * sin + y * cos;
        
        // Step 3: Translate to world position
        return {
            x: rotatedX + position.x,
            y: rotatedY + position.y
        };
    }
    
    drawTriangle(obj) {
        // GEOMETRY STAGE: Transform all vertices
        const transformedVertices = obj.vertices.map(vertex => 
            this.transformVertex(vertex, obj.position, obj.rotation, obj.scale)
        );
        
        // RASTERIZATION STAGE: Begin path and draw pixels
        this.ctx.beginPath();
        this.ctx.moveTo(transformedVertices[0].x, transformedVertices[0].y);
        this.ctx.lineTo(transformedVertices[1].x, transformedVertices[1].y);
        this.ctx.lineTo(transformedVertices[2].x, transformedVertices[2].y);
        this.ctx.closePath();
        
        // Rasterization: Fill pixels
        this.ctx.fillStyle = obj.color;
        this.ctx.fill();
        
        // Rasterization: Stroke edges
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
                transformedVertices.forEach(v => {
            this.ctx.beginPath();
            this.ctx.arc(v.x, v.y, 3, 0, 2 * Math.PI);
            this.ctx.fillStyle = '#FFD700';
            this.ctx.fill();
            this.ctx.strokeStyle = '#333';
            this.ctx.stroke();
        });
    }
    
    drawSquare(obj) {
        // GEOMETRY STAGE: Transform all vertices
        const transformedVertices = obj.vertices.map(vertex => 
            this.transformVertex(vertex, obj.position, obj.rotation, obj.scale)
        );
                this.ctx.beginPath();
        this.ctx.moveTo(transformedVertices[0].x, transformedVertices[0].y);
        for (let i = 1; i < transformedVertices.length; i++) {
            this.ctx.lineTo(transformedVertices[i].x, transformedVertices[i].y);
        }
        this.ctx.closePath();
        
        // Rasterization: Fill and stroke
        this.ctx.fillStyle = obj.color;
        this.ctx.fill();
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // Visualize vertices
        transformedVertices.forEach(v => {
            this.ctx.beginPath();
            this.ctx.arc(v.x, v.y, 3, 0, 2 * Math.PI);
            this.ctx.fillStyle = '#FFD700';
            this.ctx.fill();
            this.ctx.stroke();
        });
    }
    
    drawGrid() {
        // Helper to visualize coordinate system
        this.ctx.save();
        this.ctx.strokeStyle = '#ddd';
        this.ctx.lineWidth = 1;
        
        // Draw vertical lines
        for (let x = 0; x <= this.canvas.width; x += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = 0; y <= this.canvas.height; y += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
        this.ctx.restore();
    }
    
    drawInfo() {
        // RASTERIZATION STAGE: Draw text as pixels
        this.ctx.font = 'bold 14px monospace';
        this.ctx.fillStyle = '#333';
        this.ctx.shadowBlur = 0;
        this.ctx.fillText(`Animation: ${this.isAnimating ? 'RUNNING' : 'PAUSED'}`, 10, 30);
        this.ctx.fillText(`Triangle: (${Math.round(this.objects.triangle.position.x)}, ${Math.round(this.objects.triangle.position.y)})`, 10, 55);
        this.ctx.fillText(`Square: (${Math.round(this.objects.square.position.x)}, ${Math.round(this.objects.square.position.y)})`, 10, 80);
        this.ctx.fillText(` Rotation: Triangle ${(this.objects.triangle.rotation % (2*Math.PI)).toFixed(2)} rad`, 10, 105);
        this.ctx.fillText(` Rotation: Square ${(this.objects.square.rotation % (2*Math.PI)).toFixed(2)} rad`, 10, 130);
    }
    
    animate() {
        // APPLICATION STAGE: Update game state
        this.updatePositions();
        
        // Clear canvas (Rasterization: clear pixels)
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background grid (Rasterization)
        this.drawGrid();
        
        // GEOMETRY + RASTERIZATION STAGES: Draw objects
        this.drawTriangle(this.objects.triangle);
        this.drawSquare(this.objects.square);
        
        // Draw UI overlay (Rasterization)
        this.drawInfo();
        
        // Draw title (Rasterization)
        this.ctx.font = 'bold 20px "Segoe UI"';
        this.ctx.fillStyle = '#667eea';
        this.ctx.fillText('Graphics Pipeline Demo', this.canvas.width - 250, 40);
        
        // Continue animation loop
        if (this.isAnimating) {
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            // Still render static frame but don't continue animation
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
}

// Initialize the application when page loads
window.addEventListener('DOMContentLoaded', () => {
    new GraphicsPipelineDemo();
});