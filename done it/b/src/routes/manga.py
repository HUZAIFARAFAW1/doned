from flask import Blueprint, request, jsonify
import requests
import json

manga_bp = Blueprint('manga', __name__)

MANGADX_API_BASE = 'https://api.mangadex.org'

@manga_bp.route('/manga/search', methods=['GET'])
def search_manga():
    """Search for manga using MangaDx API"""
    try:
        query = request.args.get('q', '')
        limit = request.args.get('limit', 20)
        offset = request.args.get('offset', 0)
        
        if not query:
            return jsonify({'error': 'Query parameter is required'}), 400
        
        params = {
            'title': query,
            'limit': limit,
            'offset': offset,
            'order[relevance]': 'desc'
        }
        
        response = requests.get(f'{MANGADX_API_BASE}/manga', params=params)
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({'error': 'Failed to fetch manga'}), response.status_code
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@manga_bp.route('/manga/<manga_id>', methods=['GET'])
def get_manga_details(manga_id):
    """Get detailed information about a specific manga"""
    try:
        response = requests.get(f'{MANGADX_API_BASE}/manga/{manga_id}')
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({'error': 'Manga not found'}), response.status_code
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@manga_bp.route('/manga/<manga_id>/chapters', methods=['GET'])
def get_manga_chapters(manga_id):
    """Get chapters for a specific manga"""
    try:
        limit = request.args.get('limit', 100)
        offset = request.args.get('offset', 0)
        
        params = {
            'manga': manga_id,
            'limit': limit,
            'offset': offset,
            'order[chapter]': 'asc',
            'translatedLanguage[]': ['en']
        }
        
        response = requests.get(f'{MANGADX_API_BASE}/chapter', params=params)
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({'error': 'Failed to fetch chapters'}), response.status_code
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@manga_bp.route('/chapter/<chapter_id>/pages', methods=['GET'])
def get_chapter_pages(chapter_id):
    """Get pages for a specific chapter"""
    try:
        response = requests.get(f'{MANGADX_API_BASE}/at-home/server/{chapter_id}')
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({'error': 'Chapter not found'}), response.status_code
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@manga_bp.route('/manga/popular', methods=['GET'])
def get_popular_manga():
    """Get popular manga"""
    try:
        limit = request.args.get('limit', 20)
        offset = request.args.get('offset', 0)
        
        params = {
            'limit': limit,
            'offset': offset,
            'order[followedCount]': 'desc',
            'contentRating[]': ['safe', 'suggestive']
        }
        
        response = requests.get(f'{MANGADX_API_BASE}/manga', params=params)
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({'error': 'Failed to fetch popular manga'}), response.status_code
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@manga_bp.route('/manga/latest', methods=['GET'])
def get_latest_manga():
    """Get latest updated manga"""
    try:
        limit = request.args.get('limit', 20)
        offset = request.args.get('offset', 0)
        
        params = {
            'limit': limit,
            'offset': offset,
            'order[updatedAt]': 'desc',
            'contentRating[]': ['safe', 'suggestive']
        }
        
        response = requests.get(f'{MANGADX_API_BASE}/manga', params=params)
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({'error': 'Failed to fetch latest manga'}), response.status_code
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

