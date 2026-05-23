/**
 * HardwareVision AI — Frontend Script
 * Handles image upload, API communication, and result rendering.
 */

(function () {
    "use strict";

    // ===== DOM Elements =====
    const dropzone = document.getElementById("dropzone");
    const dropzoneContent = document.getElementById("dropzone-content");
    const fileInput = document.getElementById("file-input");
    const preview = document.getElementById("preview");
    const previewImage = document.getElementById("preview-image");
    const previewRemove = document.getElementById("preview-remove");
    const btnAnalyze = document.getElementById("btn-analyze");
    const btnText = document.querySelector(".btn-analyze__text");
    const btnLoader = document.getElementById("btn-loader");
    const uploadSection = document.getElementById("upload-section");
    const resultsSection = document.getElementById("results-section");
    const errorSection = document.getElementById("error-section");
    const resultClass = document.getElementById("result-class");
    const confidenceFill = document.getElementById("confidence-fill");
    const confidenceValue = document.getElementById("confidence-value");
    const errorMessage = document.getElementById("error-message");
    const btnRetry = document.getElementById("btn-retry");
    const btnErrorRetry = document.getElementById("btn-error-retry");

    // ===== State =====
    let selectedFile = null;

    // ===== Utility: Pretty class name =====
    function formatClassName(name) {
        if (!name) return "Desconhecido";
        return name
            .replace(/[_-]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    }

    // ===== Dropzone Events =====

    // Click to select file
    dropzone.addEventListener("click", (e) => {
        if (selectedFile && e.target.closest(".preview__remove")) return;
        if (!selectedFile) {
            fileInput.click();
        }
    });

    // Keyboard accessibility
    dropzone.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInput.click();
        }
    });

    // File input change
    fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files[0]) {
            handleFileSelected(fileInput.files[0]);
        }
    });

    // Drag & drop
    dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("dropzone--active");
    });

    dropzone.addEventListener("dragleave", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dropzone--active");
    });

    dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dropzone--active");

        const files = e.dataTransfer.files;
        if (files && files[0]) {
            const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/bmp"];
            if (allowedTypes.includes(files[0].type)) {
                handleFileSelected(files[0]);
            }
        }
    });

    // Remove image
    previewRemove.addEventListener("click", (e) => {
        e.stopPropagation();
        clearFile();
    });

    // ===== File Handling =====
    function handleFileSelected(file) {
        selectedFile = file;

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            dropzoneContent.hidden = true;
            preview.hidden = false;
            dropzone.classList.add("dropzone--has-file");
            btnAnalyze.disabled = false;
        };
        reader.readAsDataURL(file);
    }

    function clearFile() {
        selectedFile = null;
        fileInput.value = "";
        previewImage.src = "";
        preview.hidden = true;
        dropzoneContent.hidden = false;
        dropzone.classList.remove("dropzone--has-file");
        btnAnalyze.disabled = true;
    }

    // ===== Analyze =====
    btnAnalyze.addEventListener("click", () => {
        if (!selectedFile) return;
        runInference();
    });

    async function runInference() {
        // UI: loading state
        setLoading(true);
        hideResults();
        hideError();

        const formData = new FormData();
        formData.append("image", selectedFile);

        try {
            const response = await fetch("/infer", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok || !data.ok) {
                throw new Error(data.error || "Erro desconhecido ao processar a imagem.");
            }

            showResults(data);
        } catch (err) {
            showError(err.message || "Não foi possível conectar ao servidor.");
        } finally {
            setLoading(false);
        }
    }

    // ===== UI State Helpers =====
    function setLoading(isLoading) {
        if (isLoading) {
            btnAnalyze.disabled = true;
            btnAnalyze.classList.add("btn-analyze--loading");
            btnText.hidden = true;
            btnLoader.hidden = false;
        } else {
            btnAnalyze.classList.remove("btn-analyze--loading");
            btnText.hidden = false;
            btnLoader.hidden = true;
            btnAnalyze.disabled = !selectedFile;
        }
    }

    function showResults(data) {
        // Hide upload, show results
        uploadSection.hidden = true;
        resultsSection.hidden = false;

        // Main prediction
        resultClass.textContent = formatClassName(data.predictedClass);

        const pct = Math.round(data.confidence * 100);
        confidenceValue.textContent = pct + "%";

        // Animate confidence bar
        requestAnimationFrame(() => {
            confidenceFill.style.width = pct + "%";
        });
    }

    function hideResults() {
        resultsSection.hidden = true;
        confidenceFill.style.width = "0%";
    }

    function showError(message) {
        uploadSection.hidden = true;
        errorSection.hidden = false;
        errorMessage.textContent = message;
    }

    function hideError() {
        errorSection.hidden = true;
    }

    // ===== Retry / New Analysis =====
    function resetToUpload() {
        hideResults();
        hideError();
        clearFile();
        uploadSection.hidden = false;
    }

    btnRetry.addEventListener("click", resetToUpload);
    btnErrorRetry.addEventListener("click", resetToUpload);
})();
