module.exports = {
  siteMetadata: {
    siteUrl: "https://mazegenerators.gatsbyjs.io/",
    title: "Maze Generators",
  },
  pathPrefix: process.env.VERCEL === "1" ? "" : "/maze-generators",
  plugins: [`gatsby-plugin-react-helmet`],
};
