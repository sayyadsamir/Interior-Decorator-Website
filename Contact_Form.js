document.querySelector('#Form_Button').addEventListener('click', function (e) {

    e.preventDefault(); 

    let promise = new Promise((resolve, reject) => {

        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => resolve(data))
            .catch(error => reject(error));
    });

   
    promise
        .then(result => {
            
            console.log("Data fetched successfully:", result);
            
        })
        .catch(err => {
            console.error("Fetch error:", err);
            alert("Something went wrong!");
        });
});
