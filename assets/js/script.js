// ==========================================
// 1. RECUPERATION DES ELEMENTS DU DOM
// ==========================================

const form = document.getElementById('comment-form')
const errorMessage = document.getElementById('error-message')
const commentList = document.getElementById('comment-list')
 
// ==========================================
// 2. FONCTION
// ==========================================

/**
    * ajoute un commentaire
    * @param {string} firstName - prenom
    * @param {string} lastName - nom
    * @param {string} message - message
*/

const createComment = (firstName, lastName, message) => {
    const comment = document.createElement('div')
    comment.className = 'flex space-x-4 text-sm text-gray-500'

    const content = document.createElement('div')
    content.className = 'flex-1 py-10'

    const author = document.createElement('h3')
    author.className = 'font-medium text-gray-900'
    author.textContent = `${firstName} ${lastName}`

    const textBlock = document.createElement('div')
    textBlock.className = 'prose prose-sm mt-4 max-w-none text-gray-500'

    const text = document.createElement('p')
    // anti xss
    text.textContent = message

    textBlock.appendChild(text)
    content.appendChild(author)
    content.appendChild(textBlock)
    comment.appendChild(content)
    
    commentList.appendChild(comment)
}


// ==========================================
// 3. ECOUTEUR EVENT 
// ==========================================

form.addEventListener('submit', function(event) {
    event.preventDefault()

    const formData = new FormData(form)
    
    const firstName = formData.get('first-name').trim()
    const lastName = formData.get('last-name').trim()
    const message = formData.get('message').trim()
    
    // stoppe l'envoi si un champ est vide
    if (firstName === '' || lastName === '' || message === '') {
        errorMessage.style.display = 'block'
        return
    }

    errorMessage.style.display = 'none'
    createComment(firstName, lastName, message)
    form.reset()
})