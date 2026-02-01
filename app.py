from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

game_choices = ['rock', 'paper', 'scissor']

def check_winner(user, computer):
    if user == computer:
        return 'Tie'
    elif (user == 'rock' and computer == 'scissor') or \
         (user == 'paper' and computer == 'rock') or \
         (user == 'scissor' and computer == 'paper'):
        return 'You win!'
    else:
        return 'Computer wins!'

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/play', methods=['POST'])
def play():
    data = request.json
    user_choice = data['choice']
    computer_choice = random.choice(game_choices)
    result = check_winner(user_choice, computer_choice)
    return jsonify({
        'user': user_choice,
        'computer': computer_choice,
        'result': result
    })

if __name__ == '__main__':
    app.run(debug=True)
