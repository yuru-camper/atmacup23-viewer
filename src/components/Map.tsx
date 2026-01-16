import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { useState, useEffect } from 'react';
import type { ImageData } from '../types';
import { loadTrainData } from '../utils/loadData';
import 'leaflet/dist/leaflet.css';

export default function Map() {
  const [imageData, setImageData] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  useEffect(() => {
    loadTrainData()
      .then(data => {
        setImageData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Failed to load data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-xl font-semibold text-gray-700">データを読み込み中...</div>
      </div>
    );
  }

  // データの中心を計算
  const centerLat = imageData.length > 0 
    ? imageData.reduce((sum, d) => sum + d.latitude, 0) / imageData.length 
    : 35.6;
  const centerLon = imageData.length > 0 
    ? imageData.reduce((sum, d) => sum + d.longitude, 0) / imageData.length 
    : 139.7;

  return (
    <div className="relative w-full h-screen">
      <MapContainer
        center={[centerLat, centerLon]}
        zoom={13}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {imageData.map((data, idx) => (
          <CircleMarker
            key={idx}
            center={[data.latitude, data.longitude]}
            radius={6}
            pathOptions={{
              color: '#3b82f6',
              fillColor: '#60a5fa',
              fillOpacity: 0.6,
              weight: 2
            }}
            eventHandlers={{
              mouseover: () => setHoveredImage(data.filename),
              mouseout: () => setHoveredImage(null)
            }}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold mb-1">{data.filename}</p>
                <p className="text-gray-600 text-xs">
                  {data.latitude.toFixed(6)}, {data.longitude.toFixed(6)}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* ホバー時の画像表示 */}
      {hoveredImage && (
        <div className="absolute top-4 right-4 z-[1000] bg-white rounded-lg shadow-2xl p-2 border-2 border-blue-400">
          <img
            src={`/data/images/${hoveredImage}`}
            alt={hoveredImage}
            className="max-w-md max-h-96 rounded object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
          <p className="mt-2 text-xs text-gray-600 text-center">{hoveredImage}</p>
        </div>
      )}

      {/* 情報パネル */}
      <div className="absolute top-4 left-4 z-[1000] bg-white rounded-lg shadow-lg p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-2">画像データビューアー</h2>
        <p className="text-sm text-gray-600">
          総画像数: <span className="font-semibold text-blue-600">{imageData.length}</span>
        </p>
        <p className="text-xs text-gray-500 mt-2">
          マーカーにホバーすると画像が表示されます
        </p>
      </div>
    </div>
  );
}
