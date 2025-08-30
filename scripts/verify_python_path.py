# scripts/verify_python_path.py
import sys
import os

print(f"---PYTHON_EXECUTABLE_PATH---")
print(sys.executable)
print(f"---PYTHON_VERSION---")
print(sys.version)
print(f"---WORKING_DIRECTORY---")
print(os.getcwd())
print(f"--------------------------")
