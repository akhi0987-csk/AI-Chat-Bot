import subprocess


def get_ai_response(prompt):
    try:
        
        if prompt.strip().lower() == "clear":
            return "🧹 Chat history cleared!"

        result = subprocess.run(
            ["C:\\Users\\DASARI AKHILA\\AppData\\Local\\Programs\\Ollama\\ollama.exe", "run", "tinyllama"],
            input=prompt,
            text=True,
            capture_output=True,
            timeout=60
        )
        print("STDOUT:", result.stdout)
        print("STDERR:", result.stderr)
        return result.stdout.strip() or " No response from TinyLlama."
    except Exception as e:
        return f"Error: {e}"
