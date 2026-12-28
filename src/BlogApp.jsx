import { motion } from "framer-motion";
import { blog, blogConfig, personalInfo } from "./data";

// Animation variants (kept consistent with the home page)
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const fadeInItem = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const theme = {
  bg: "#ffffff",
  text: "#000000",
  link: "#1d4ed8",
  secondaryText: "#666666",
};

const linkStyle = { color: theme.link, textDecoration: "underline" };

function BlogApp() {
  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        fontFamily: '"JetBrains Mono", "Courier New", Courier, monospace',
        fontSize: "14px",
        lineHeight: "1.7",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "60px 40px",
        }}
      >
        {/* Header */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          style={{ marginBottom: "24px" }}
        >
          <h1
            style={{
              fontSize: "18px",
              fontWeight: "normal",
              marginBottom: "4px",
            }}
          >
            <a href="/" style={{ color: "inherit", textDecoration: "none" }}>
              {personalInfo.name}
            </a>{" "}
            <span style={{ color: theme.secondaryText }}>/ blog</span>
          </h1>
          <p style={{ color: theme.secondaryText }}>
            technical writing on ai security
          </p>
        </motion.header>

        {/* Posts */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          style={{ marginBottom: "32px" }}
        >
          {blog.length === 0 ? (
            <p style={{ color: theme.secondaryText }}>
              first posts are in the works.
            </p>
          ) : (
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{ listStyleType: "disc", paddingLeft: "24px" }}
            >
              {blog.map((post, index) => (
                <motion.li
                  key={index}
                  variants={fadeInItem}
                  style={{ marginBottom: "6px" }}
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                  >
                    {post.title}
                  </a>
                  {post.date && (
                    <span style={{ color: theme.secondaryText }}>
                      {" "}
                      — {post.date}
                    </span>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </motion.section>

        {/* Footer */}
        <motion.footer
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div style={{ marginBottom: "4px" }}>
            <motion.a
              href="/"
              style={linkStyle}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              back home
            </motion.a>
            {blogConfig.substack && (
              <>
                {" "}
                <motion.a
                  href={blogConfig.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  substack
                </motion.a>
              </>
            )}
          </div>
          <div>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              style={linkStyle}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {personalInfo.email}
            </motion.a>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}

export default BlogApp;
