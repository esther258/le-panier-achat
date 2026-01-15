document.addEventListener("DOMContentLoaded",() => {
    //1.on sélectionne l'endroit où afficher le prix total
    const totalElement = document.querySelector(".total");

    // 2. Fonction pour calculer le total global
    function calculateTotal() {
        let total =0;
        
        // on regarde chaque carte de produit
        document.querySelectorAll(".card-body").forEach(card =>
        {
            const price = parseFloat(card.querySelector(".unit-price").innerText.replace("$",""));
            const qty = parseInt(card.querySelector(".quantity").innerText);
            total += price * qty;
        });
        // on met à jour l'affichage du total
        totalElement.innerText = total +"$";
    }

    // 3. on configure les boutons pour chaque produit 
    const allCards= document.querySelectorAll(".card-body");
    allCards.forEach(card=> {
        const plusBtn =
        card.querySelector(".fa-plus-circle");
        const minusBtn =
        card.querySelector(".fa-minus-circle");
        const qtySpan =
        card.querySelector(".quantity");
        const trashBtn =
        card.querySelector(".fa-trash-alt");
        const heartBtn =
        card.querySelector(".fa-heart");

        // Bouton plus
        plusBtn.addEventListener("click",() => {
            qtySpan.innerText =
            parseInt(qtySpan.innerText) +1;
            calculateTotal();
        });

        // Bouton moins 
        minusBtn.addEventListener("click",() => {
            let qty = parseInt(qtySpan.innerText);
            if(qty > 0) {
                qtySpan.innerText = qty -1;
                calculateTotal();
            }
        });

        // Bouton supprimer
        trashBtn.addEventListener("click",() => {
            card.remove();
            calculateTotal();
        });

        //Bouton like
        heartBtn.addEventListener("click", () => {
            // change la couleur au clic
            if(heartBtn.style.color ==="red") {
                heartBtn.style.color = black;
            }else{
                heartBtn.style.color ="red";
            }
        });
    });
});