const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

function createAccount() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    let password =
        document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(
        email,
        password
    )

        .then((userCredential) => {

            let user = userCredential.user;

            db.collection("users")
                .doc(user.uid)
                .set({
                    name: name,
                    email: email
                });

            document.getElementById("message").innerHTML =
                "✅ Account created successfully";

        })

        .catch((error) => {

            document.getElementById("message").innerHTML =
                error.message;

        });

}