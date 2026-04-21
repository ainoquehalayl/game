class Background {
    constructor(width, height, color) {
        this.width = width
        this.height = height
        this.color = color
    }

    draw(c) {
        c.fillStyle = this.color
        c.fillRect(0, 0, this.width, this.height)
    }
}