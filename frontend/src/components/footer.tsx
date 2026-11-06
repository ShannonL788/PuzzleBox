export default function Footer() {
    return (
        <footer>
            <div styles={styles.footerRow}>
                <div styles={styles.footerColumn}>
                    <h4>Our Games</h4>
                    <ul class="links">
                        <li><a href="/mosaic">Mosaic</a></li>
                        <li><a href="#">Game 2</a></li>
                        <li><a href="#">Game 3</a></li>
                    </ul>
                </div>

                <div styles={styles.footerColumn}>
                    <h4>Learn More</h4>
                    <ul>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                <div styles={styles.footerColumn}>
                    <h4>Community</h4>
                    <ul>
                        <i class="fa-brands fa-discord"></i>
                        <li><a href="#">Discord</a></li>
                        <i class="fa-brands fa-youtube"></i>
                        <li><a href="#">YouTube</a></li>
                        <i class="fa-brands fa-instagram"></i>
                        <li><a href="#">Instagram</a></li>
                        <i class="fa-brands fa-tiktok"></i>
                        <li><a href="#">TikTok</a></li>
                        <i class="fa-brands fa-facebook"></i>
                        <li><a href="#">Facebook</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

const styles = {
    footerRow: {
    },
    footerColumn: {
        listStyle: "none",
        marginBottom: "10px",
    },
}