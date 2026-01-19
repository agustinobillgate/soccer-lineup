import React, { useState } from 'react';
import { Users, RotateCcw } from 'lucide-react';

// Function to determine position based on grid location
const getPositionFromGrid = (row, col) => {
  // Determine horizontal position (Left, Center, Right)
  let horizontal = '';
  if (col === 0 || col === 1) {
    horizontal = 'L'; // Left
  } else if (col === 7 || col === 8) {
    horizontal = 'R'; // Right
  } else {
    horizontal = 'C'; // Center (cols 2-6)
  }
  
  // Row 0: Goalkeeper (regardless of column) - BOTTOM
  if (row === 0) return 'GK';
  
  // Row 10: Striker (regardless of column) - TOP
  if (row === 10) return 'ST';
  
  // Rows 1-3: Back (LB, CB, RB)
  if (row >= 1 && row <= 3) {
    // Unique: LWB at row 3, cols 0-1
    if (row === 3 && (col === 0 || col === 1)) return 'LWB';
    // Unique: RWB at row 3, cols 7-8
    if (row === 3 && (col === 7 || col === 8)) return 'RWB';
    
    if (horizontal === 'L') return 'LB';
    if (horizontal === 'R') return 'RB';
    return 'CB';
  }
  
  // Row 4: Defense Midfielder (LDM, CDM, RDM)
  if (row === 4) {
    if (horizontal === 'L') return 'LDM';
    if (horizontal === 'R') return 'RDM';
    return 'CDM';
  }
  
  // Row 5: Midfielder (LM, CM, RM)
  if (row === 5) {
    if (horizontal === 'L') return 'LM';
    if (horizontal === 'R') return 'RM';
    return 'CM';
  }
  
  // Row 6: Attack Midfielder (LAM, CAM, RAM)
  if (row === 6) {
    if (horizontal === 'L') return 'LAM';
    if (horizontal === 'R') return 'RAM';
    return 'CAM';
  }
  
  // Rows 7-9: Forward (LF, CF, RF)
  if (row >= 7 && row <= 9) {
    // Unique: LWF at row 7, cols 0-1
    if (row === 7 && (col === 0 || col === 1)) return 'LWF';
    // Unique: RWF at row 7, cols 7-8
    if (row === 7 && (col === 7 || col === 8)) return 'RWF';
    
    if (horizontal === 'L') return 'LF';
    if (horizontal === 'R') return 'RF';
    return 'CF';
  }
  
  return 'Unknown';
};

const SoccerLineup = () => {
  const GRID_ROWS = 11;
  const GRID_COLS = 9;
  
  // Default 4-4-2 formation - positions calculated from grid rules
  const defaultPositions = [
    { id: 1, playerName: 'Player 1', row: 0, col: 4 }, // GK
    { id: 2, playerName: 'Player 2', row: 2, col: 1 }, // LB
    { id: 3, playerName: 'Player 3', row: 2, col: 3 }, // CB
    { id: 4, playerName: 'Player 4', row: 2, col: 5 }, // CB
    { id: 5, playerName: 'Player 5', row: 2, col: 7 }, // RB
    { id: 6, playerName: 'Player 6', row: 5, col: 1 }, // LM
    { id: 7, playerName: 'Player 7', row: 5, col: 3 }, // CM
    { id: 8, playerName: 'Player 8', row: 5, col: 5 }, // CM
    { id: 9, playerName: 'Player 9', row: 5, col: 7 }, // RM
    { id: 10, playerName: 'Player 10', row: 8, col: 3 }, // CF
    { id: 11, playerName: 'Player 11', row: 8, col: 5 }, // CF
  ].map(p => ({ ...p, position: getPositionFromGrid(p.row, p.col) }));

  const [players, setPlayers] = useState(defaultPositions);
  const [draggingId, setDraggingId] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggingId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, row, col) => {
    e.preventDefault();
    if (draggingId !== null) {
      const newPosition = getPositionFromGrid(row, col);
      setPlayers(players.map(p => 
        p.id === draggingId ? { ...p, row, col, position: newPosition } : p
      ));
      setDraggingId(null);
    }
  };

  const handlePlayerNameChange = (id, newName) => {
    setPlayers(players.map(p => 
      p.id === id ? { ...p, playerName: newName } : p
    ));
  };

  const resetFormation = () => {
    setPlayers(defaultPositions);
  };

  const getPlayerAtPosition = (row, col) => {
    return players.find(p => p.row === row && p.col === col);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-green-800 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Users className="text-green-600" size={32} />
              <h1 className="text-3xl font-bold text-gray-800">Soccer Lineup</h1>
            </div>
            <button
              onClick={resetFormation}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </div>

          <p className="text-gray-600 mb-4">
            Enter player names below, then drag players to reposition them. Position labels update automatically based on field location.
          </p>

          {/* Player Name Input Section */}
          <div className="mb-6 bg-gray-50 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Player Names</h2>
            <div className="grid grid-cols-3 gap-3">
              {players.map(player => (
                <div key={player.id} className="flex gap-2">
                  <input
                    type="text"
                    value={player.playerName}
                    onChange={(e) => handlePlayerNameChange(player.id, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                    placeholder="Player name"
                  />
                  <span className="text-xs font-bold text-green-700 text-center bg-green-100 px-2 py-2 rounded whitespace-nowrap w-16">
                    {player.position}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Soccer Field */}
          <div className="bg-green-700 rounded-lg p-4 relative">
            {/* Field markings */}
            <div className="absolute inset-4 border-2 border-white rounded opacity-50"></div>
            {/* Top penalty area (larger) */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-80 h-40 border-2 border-white border-t-0 rounded-b opacity-50"></div>
            {/* Top goal area (smaller) */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-40 h-24 border-2 border-white border-t-0 rounded-b opacity-50"></div>
            {/* Bottom penalty area (larger) */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-80 h-40 border-2 border-white border-b-0 rounded-t opacity-50"></div>
            {/* Bottom goal area (smaller) */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-40 h-24 border-2 border-white border-b-0 rounded-t opacity-50"></div>
            {/* Center circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-white rounded-full opacity-50"></div>
            <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-white opacity-50"></div>

            {/* Grid */}
            <div className="relative grid gap-1" style={{ 
              gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
              gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
              minHeight: '800px',
              transform: 'scaleY(-1)'
            }}>
              {Array.from({ length: GRID_ROWS }).map((_, row) =>
                Array.from({ length: GRID_COLS }).map((_, col) => {
                  const player = getPlayerAtPosition(row, col);
                  return (
                    <div
                      key={`${row}-${col}`}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, row, col)}
                      className="flex items-center justify-center"
                    >
                      {player && (
                        <div className="flex flex-col items-center gap-1" style={{ transform: 'scaleY(-1)' }}>
                          <div
                            draggable
                            onDragStart={(e) => handleDragStart(e, player.id)}
                            className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center cursor-move hover:scale-110 transition-transform border-4 border-black"
                          >
                            <span className="text-sm font-bold text-black">
                              {player.position}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-white text-center leading-tight max-w-[80px] break-words">
                            {(() => {
                              const name = player.playerName.trim();
                              const words = name.split(/\s+/);
                              
                              if (words.length >= 2) {
                                // 2 or more words: always break line
                                return words.map((word, i) => (
                                  <span key={i} className="block">
                                    {word.length > 20 ? word.substring(0, 20) : word}
                                  </span>
                                ));
                              } else {
                                // 1 word: max 20 chars per line
                                const word = words[0];
                                if (word.length <= 20) {
                                  return word;
                                } else {
                                  return (
                                    <>
                                      <span className="block">{word.substring(0, 20)}</span>
                                      <span className="block">{word.substring(20, 40)}</span>
                                    </>
                                  );
                                }
                              }
                            })()}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoccerLineup;