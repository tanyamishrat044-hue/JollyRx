# Upload to GitHub

1. Make sure you have permission to share this work externally. Start with a private GitHub repository named JollyRx.
2. Extract the supplied archive and open the JollyRx folder in VS Code.
3. Create an empty GitHub repository (do not initialize it with a README).
4. Run the following commands in the extracted folder, replacing USERNAME with your GitHub username:

```sh
git init
git add .
git status
git commit -m "Add JollyRx portfolio source reference and demo"
git branch -M main
git remote add origin https://github.com/USERNAME/JollyRx.git
git push -u origin main
```

5. Review the uploaded files and test results. Only switch the repository visibility to public when authorized.
6. If you have approval for public hosting, a static host serving the repository root can expose /demo/. Clearly label this as a portfolio simulation. It is independent of the original Zoho service.
