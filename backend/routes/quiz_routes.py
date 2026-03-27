from flask import Blueprint, jsonify, request
from services.quiz_service import get_all_questions, calculate_score

quiz_bp = Blueprint("quiz", __name__)

@quiz_bp.route("/questions", methods=["GET"])
def fetch_questions():
    difficulty = request.args.get("difficulty", "medium")
    questions = get_all_questions(difficulty=difficulty)
    return jsonify(questions)

@quiz_bp.route("/submit", methods=["POST"])
def submit_quiz():
    data = request.json
    score = calculate_score(data["answers"])
    return jsonify({"score": score})