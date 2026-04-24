"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 13
   Case Problem 1

   Author: JAAFAR
   Date: 04/23/2026  
   
   Filename: mpl_links.js

*/
 // creating an event listener for the load event of the menu with drop downs
window.addEventListener("load", function () {

    let allSelect = document.querySelectorAll("form[name='govLinks'] select");

    //looping through: i=0 to start at very first element 
   for (let i = 0; 
   
   // to keep looping until it reaches the end of the list of select elements   
   i < allSelect.length; i++) {

   //then allselect index to select one element from the dropdown menu 
   // and onchange to mark a single drop down
   allSelect[i].onchange = function (event) {

   //event target for the element to trigger the event
   // location href to change the URL to the value of the selected option
   // event target value to get the currently selected option’s value
   location.href = event.target.value;
   };
   }

});
