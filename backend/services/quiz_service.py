import requests
import random
import html

# 🔥 Store current quiz questions
CURRENT_QUESTIONS = []

def get_all_questions(difficulty="medium"):
    global CURRENT_QUESTIONS

    url = f"https://opentdb.com/api.php?amount=10&difficulty={difficulty}&type=multiple"
    response = requests.get(url)
    data = response.json()

    questions = []

    for item in data["results"]:
        options = item["incorrect_answers"]
        options.append(item["correct_answer"])
        random.shuffle(options)

        questions.append({
            "question": html.unescape(item["question"]),
            "options": [html.unescape(opt) for opt in options],
            "answer": html.unescape(item["correct_answer"])
        })

    CURRENT_QUESTIONS = questions
    return questions


def calculate_score(user_answers):
    global CURRENT_QUESTIONS

    score = 0

    for i, q in enumerate(CURRENT_QUESTIONS):
        if user_answers[i] == q["answer"]:
            score += 1

    return score