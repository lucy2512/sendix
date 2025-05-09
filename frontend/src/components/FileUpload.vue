<template>
<div class="min-h-screen bg-gray-100 flex flex-col items-center p-6">
    <h1 class="text-3xl font-bold text-blue-600 mb-6">File Sharing App</h1>

    <div class="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
    <input
        type="file"
        @change="handleFileChange"
        class="mb-4 w-full border border-gray-300 rounded p-2"
    />
    <button
        @click="uploadFile"
        class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition duration-300 w-full"
    >
        Upload
    </button>

    
    <!-- <div>
        <p v-if="error" class="mt-4 text-red-500 font-medium">{{ error }}</p>
        <p v-else class="mt-4 text-green-500 font-medium">File uploaded successfully!!!</p>
    </div> -->
    <div v-if="fileUrl" class="mt-6 p-4 bg-green-100 border border-green-300 rounded">
        <p class="text-green-800 font-semibold mb-2">File uploaded successfully:</p>
        <a
        :href="fileUrl"
        target="_blank"
        class="block break-words text-blue-600 underline"
        >
        {{ fileUrl }}
        </a>
    </div>
    </div>
</div>
</template>

<script>
import axios from 'axios';


const api = import.meta.env.VITE_API_URL;

export default {
name: 'FileUpload',
data() {
    return {
    file: null,
    fileUrl: '',
    error: '',
    };
},
methods: {
    handleFileChange(event) {
    this.file = event.target.files[0];
    },
    async uploadFile() {
    if (!this.file) {
        this.error = 'Please select a file.';
        return;
    }

    const formData = new FormData();
    formData.append('file', this.file);

    try {
        console.log("API:",api);
        const response = await axios.post(`${api}/api/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
        });

        this.fileUrl = response.data.url;
        this.error = '';
    } catch (err) {
        this.error = err.response?.data?.message || 'Upload failed.';
    }
    },
},
};
</script>

<style scoped>
body {
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>